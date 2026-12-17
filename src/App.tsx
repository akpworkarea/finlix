import React, { useState, useMemo, useEffect } from 'react';
import {
  Building2, ShieldCheck, CreditCard, FileText, Users, BarChart3,
  Calculator, PhoneCall, MessageCircle, Bell, Search, CheckCircle2,
  AlertCircle, Clock, Upload, ArrowRight, ChevronRight, LogOut,
  User, Lock, Mail, Smartphone, Landmark, Briefcase, TrendingUp,
  Layers, Plus, Trash2, Eye, Download, Filter, X, Check, Menu,
  RefreshCw, Award, HelpCircle, Share2, Copy, ExternalLink,
  Calendar, IndianRupee, Percent, Sliders, ChevronDown, Sparkles,
  FileCheck, UserCheck, Building, ClipboardList, Send, Shield
} from 'lucide-react';

// --- Utility Formatting ---
const formatINR = (num) => {
  if (num === undefined || num === null || isNaN(num)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

const formatCompactINR = (num) => {
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
  return formatINR(num);
};

// --- Initial Mock Data ---
const FINANCIAL_PRODUCTS = [
  // Retail & Secured
  { id: 'pl', name: 'Personal Loan', category: 'Retail & Secured', rate: '10.49% - 16.50%', tenure: '1 - 5 Yrs', maxAmount: '₹40 L', desc: 'Unsecured instant funds for medical, travel, wedding, or personal needs.', icon: 'User' },
  { id: 'hl', name: 'Home Loan', category: 'Retail & Secured', rate: '8.35% - 9.75%', tenure: '5 - 30 Yrs', maxAmount: '₹15 Cr', desc: 'Affordable housing finance for purchase, construction, or balance transfer.', icon: 'Building' },
  { id: 'lap', name: 'Loan Against Property (LAP)', category: 'Retail & Secured', rate: '9.25% - 12.00%', tenure: '3 - 15 Yrs', maxAmount: '₹25 Cr', desc: 'Unlock high-value liquidity against residential or commercial property.', icon: 'Landmark' },
  { id: 'las', name: 'Loan Against Shares (LAS)', category: 'Retail & Secured', rate: '9.50% - 11.50%', tenure: '1 - 3 Yrs', maxAmount: '₹10 Cr', desc: 'Overdraft facility against pledged equity shares, mutual funds & bonds.', icon: 'TrendingUp' },
  // Business & Working Capital
  { id: 'bl', name: 'Business Loan', category: 'Business & Working Capital', rate: '12.50% - 19.00%', tenure: '1 - 5 Yrs', maxAmount: '₹2 Cr', desc: 'Collateral-free growth capital for MSMEs, traders, and service enterprises.', icon: 'Briefcase' },
  { id: 'wc', name: 'Working Capital', category: 'Business & Working Capital', rate: '9.75% - 13.50%', tenure: '12 Months', maxAmount: '₹50 Cr', desc: 'Fund day-to-day operations, inventory cycles, and seasonal demand spikes.', icon: 'RefreshCw' },
  { id: 'od', name: 'Overdraft (OD)', category: 'Business & Working Capital', rate: '10.00% - 14.00%', tenure: 'Revolving', maxAmount: '₹10 Cr', desc: 'Pay interest only on the utilized amount with flexible withdrawal limits.', icon: 'Layers' },
  { id: 'dod', name: 'Dropline Overdraft (DOD)', category: 'Business & Working Capital', rate: '10.25% - 13.75%', tenure: '3 - 10 Yrs', maxAmount: '₹15 Cr', desc: 'Hybrid OD facility where the sanctioned limit reduces gradually each month.', icon: 'Sliders' },
  // Commercial & Trade
  { id: 'bd', name: 'Bill Discounting', category: 'Commercial & Trade', rate: '9.00% - 12.50%', tenure: '30 - 120 Days', maxAmount: '₹20 Cr', desc: 'Convert unpaid GST invoices into immediate cash flow without collateral.', icon: 'FileText' },
  { id: 'scf', name: 'Supply Chain Finance', category: 'Commercial & Trade', rate: '8.75% - 11.75%', tenure: '30 - 90 Days', maxAmount: '₹100 Cr', desc: 'Dealer and vendor financing programs anchored by large corporates.', icon: 'Share2' },
  { id: 'bf', name: 'Bridge Funding', category: 'Commercial & Trade', rate: '13.50% - 18.00%', tenure: '6 - 18 Months', maxAmount: '₹50 Cr', desc: 'Short-term interim financing to close time-sensitive deals or acquisitions.', icon: 'Clock' },
  // Institutional & Special
  { id: 'pf', name: 'Private Funding', category: 'Institutional & Special', rate: '14.00% - 21.00%', tenure: '1 - 5 Yrs', maxAmount: '₹100 Cr', desc: 'Bespoke non-banking debt solutions for special situations and rapid growth.', icon: 'Shield' },
  { id: 'cf', name: 'Corporate Finance', category: 'Institutional & Special', rate: '8.50% - 11.50%', tenure: '3 - 12 Yrs', maxAmount: '₹500 Cr', desc: 'Project finance, capex expansion, and debt syndication for mid/large caps.', icon: 'Building2' },
  { id: 'sf', name: 'Structured Finance', category: 'Institutional & Special', rate: '11.00% - 15.50%', tenure: '2 - 7 Yrs', maxAmount: '₹250 Cr', desc: 'Customized mezzanine, quasi-equity, and securitized debt instruments.', icon: 'Award' },
];

const INITIAL_APPLICATIONS = [
  {
    id: 'FLX-2026-8412',
    customerName: 'Aarav Mehta',
    company: 'Mehta Precision Tools Pvt Ltd',
    products: ['Working Capital', 'Bill Discounting'],
    amount: 7500000,
    tenure: 36,
    purpose: 'Raw material procurement & export order fulfillment',
    status: 'Underwriting',
    stepIndex: 3, // 0: Submitted, 1: KYC Verified, 2: Credit Assessment, 3: Underwriting, 4: Approved, 5: Disbursed
    date: '2026-12-10',
    kycStatus: 'Verified',
    creditScore: 782,
    rm: { name: 'Rohan Sharma', phone: '+91 98201 44512', email: 'rohan.sharma@finlixcapital.in' },
    docs: ['PAN_Card.pdf', 'GST_Returns_12M.pdf', 'Balance_Sheet_FY26.pdf'],
    utr: ''
  },
  {
    id: 'FLX-2026-8390',
    customerName: 'Priya Nair',
    company: 'Nair Logistics LLP',
    products: ['Business Loan'],
    amount: 2500000,
    tenure: 48,
    purpose: 'Fleet expansion (3 commercial EVs)',
    status: 'Approved',
    stepIndex: 4,
    date: '2026-12-04',
    kycStatus: 'Verified',
    creditScore: 758,
    rm: { name: 'Sneha Kulkarni', phone: '+91 98765 22190', email: 'sneha.k@finlixcapital.in' },
    docs: ['PAN_Card.pdf', 'Bank_Statement_12M.pdf'],
    utr: 'UTRFLX202699104'
  },
  {
    id: 'FLX-2026-8355',
    customerName: 'Vikramjit Singh',
    company: 'Individual',
    products: ['Home Loan'],
    amount: 12000000,
    tenure: 240,
    purpose: 'Purchase of residential apartment in Dehradun',
    status: 'Disbursed',
    stepIndex: 5,
    date: '2026-11-22',
    kycStatus: 'Verified',
    creditScore: 814,
    rm: { name: 'Rohan Sharma', phone: '+91 98201 44512', email: 'rohan.sharma@finlixcapital.in' },
    docs: ['PAN_Card.pdf', 'Property_Agreement.pdf', 'Salary_Slips_6M.pdf'],
    utr: 'HDFC00091827364'
  }
];

const INITIAL_LEADS = [
  { id: 'LD-101', name: 'Karan Malhotra', phone: '+91 98111 23456', product: 'Loan Against Property (LAP)', amount: 35000000, stage: 'Hot', assignedTo: 'Rohan Sharma', reminder: '2026-12-18', completed: false },
  { id: 'LD-102', name: 'Ananya Deshmukh', phone: '+91 99220 77812', product: 'Supply Chain Finance', amount: 15000000, stage: 'Qualified', assignedTo: 'Sneha Kulkarni', reminder: '2026-12-19', completed: false },
  { id: 'LD-103', name: 'Rajeshwari Textiles', phone: '+91 98400 55109', product: 'Dropline Overdraft (DOD)', amount: 8000000, stage: 'New', assignedTo: 'Unassigned', reminder: '2026-12-17', completed: false },
  { id: 'LD-104', name: 'Siddharth Verma', phone: '+91 97170 90811', product: 'Personal Loan', amount: 1200000, stage: 'Contacted', assignedTo: 'Amit Joshi', reminder: '2026-12-20', completed: true },
];

const INITIAL_CUSTOMERS = [
  { id: 'CUST-01', name: 'Aarav Mehta', email: 'aarav@mehtatools.in', phone: '+91 98200 11223', type: 'Corporate', cibil: 782, kyc: 'Verified', totalExposure: 7500000 },
  { id: 'CUST-02', name: 'Priya Nair', email: 'priya@nairlogistics.in', phone: '+91 98450 33445', type: 'Corporate', cibil: 758, kyc: 'Verified', totalExposure: 2500000 },
  { id: 'CUST-03', name: 'Vikramjit Singh', email: 'vikram.singh@example.in', phone: '+91 98100 55667', type: 'Individual', cibil: 814, kyc: 'Verified', totalExposure: 12000000 },
  { id: 'CUST-04', name: 'Neha Kapoor', email: 'neha.k@example.in', phone: '+91 98711 99001', type: 'Individual', cibil: 712, kyc: 'Pending', totalExposure: 0 },
];

const APP_STEPS = ['Submitted', 'KYC Verified', 'Credit Assessment', 'Underwriting', 'Approved', 'Disbursed'];

const TEAM_MEMBERS = ['Unassigned', 'Rohan Sharma', 'Sneha Kulkarni', 'Amit Joshi', 'Pooja Verma'];

// --- Toast Component ---
function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all ${
            t.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : t.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-slate-900 border-slate-700 text-white'
          }`}
        >
          {t.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : t.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          ) : (
            <Sparkles className="w-5 h-5 text-blue-400 shrink-0" />
          )}
          <span className="flex-1">{t.message}</span>
          <button onClick={() => removeToast(t.id)} className="opacity-60 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

// --- Main Application Component ---
export default function App() {
  // Navigation & UI State
  const [role, setRole] = useState('customer'); // 'customer' | 'admin'
  const [activeTab, setActiveTab] = useState('hub');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [showCallbackModal, setShowCallbackModal] = useState(false);
  const [docPreviewModal, setDocPreviewModal] = useState(null);

  // Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Application FLX-2026-8412 updated', desc: 'Moved to Underwriting stage by Rohan Sharma.', time: '12m ago', read: false },
    { id: 2, title: 'KYC Document Verified', desc: 'PAN & Bank Account penny-drop verified successfully.', time: '2h ago', read: false },
    { id: 3, title: 'CIBIL Score Refreshed', desc: 'Your credit score is 782 (Excellent).', time: '1d ago', read: true },
  ]);

  // Shared Data State (Synced between Customer & Admin)
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);

  // Customer Profile & Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [profile, setProfile] = useState({
    name: 'Aarav Mehta',
    email: 'aarav@mehtatools.in',
    phone: '+91 98200 11223',
    city: 'Dehradun, Uttarakhand',
    mobileVerified: true,
    emailVerified: true,
  });

  // Auth Modal Internal State
  const [authMode, setAuthMode] = useState('otp'); // 'otp' | 'password'
  const [authMobile, setAuthMobile] = useState('9820011223');
  const [authEmail, setAuthEmail] = useState('aarav@mehtatools.in');
  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [mobileOtpInput, setMobileOtpInput] = useState('');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtpInput, setEmailOtpInput] = useState('');

  // Product Hub Filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategory, setProductCategory] = useState('All');

  // Credit & Eligibility State
  const [creditScore, setCreditScore] = useState(782);
  const [monthlyIncome, setMonthlyIncome] = useState(450000);
  const [existingLoans, setExistingLoans] = useState([
    { id: 1, bank: 'HDFC Bank', type: 'Auto Loan', outstanding: 850000, emi: 28500 },
    { id: 2, bank: 'ICICI Bank', type: 'Business Loan', outstanding: 1800000, emi: 56000 },
  ]);
  const [newLoan, setNewLoan] = useState({ bank: '', type: 'Personal Loan', outstanding: '', emi: '' });

  // KYC State
  const [panInput, setPanInput] = useState('ABCDE1234F');
  const [panVerified, setPanVerified] = useState(true);
  const [aadhaarConsent, setAadhaarConsent] = useState(true);
  const [aadhaarVerified, setAadhaarVerified] = useState(true);
  const [bankAccount, setBankAccount] = useState({ number: '50100492817263', ifsc: 'HDFC0001234', verified: true, holder: 'AARAV MEHTA' });
  const [kycDocs, setKycDocs] = useState([
    { id: 'doc1', name: 'PAN Card Copy', file: 'PAN_AaravMehta.pdf', size: '420 KB', status: 'Verified' },
    { id: 'doc2', name: 'Address Proof (Utility Bill)', file: 'Electricity_Bill_Nov.pdf', size: '1.1 MB', status: 'Verified' },
  ]);

  // KYB / Company Verification State
  const [company, setCompany] = useState({
    name: 'Mehta Precision Tools Pvt Ltd',
    type: 'Private Limited',
    cin: 'U29219MH2018PTC309123',
    cinVerified: true,
    gst: '05AABCM1234F1Z5',
    gstVerified: true,
    pan: 'AABCM1234F',
    vintage: 8,
    turnover: 185000000,
    profitAfterTax: 22400000,
    ebitda: 31200000,
  });
  const [directors, setDirectors] = useState([
    { id: 1, name: 'Aarav Mehta', din: '08123456', share: 60 },
    { id: 2, name: 'Meera Mehta', din: '08123457', share: 40 },
  ]);
  const [newDirector, setNewDirector] = useState({ name: '', din: '', share: '' });

  // Loan Application Wizard State
  const [wizardProducts, setWizardProducts] = useState(['Working Capital']);
  const [wizardAmount, setWizardAmount] = useState(5000000);
  const [wizardTenure, setWizardTenure] = useState(36);
  const [wizardPurpose, setWizardPurpose] = useState('Working capital expansion & inventory purchase');
  const [selectedTrackAppId, setSelectedTrackAppId] = useState('FLX-2026-8412');

  // Admin Dashboard State
  const [adminTab, setAdminTab] = useState('applications');
  const [adminSearch, setAdminSearch] = useState('');

  // Calculators State
  const [calcTab, setCalcTab] = useState('emi'); // 'emi' | 'eligibility' | 'interest'
  const [emiAmount, setEmiAmount] = useState(2500000);
  const [emiRate, setEmiRate] = useState(10.5);
  const [emiTenure, setEmiTenure] = useState(5); // years
  const [eligIncome, setEligIncome] = useState(150000);
  const [eligEmi, setEligEmi] = useState(25000);
  const [eligRate, setEligRate] = useState(9.5);
  const [eligTenure, setEligTenure] = useState(15);
  const [flatAmount, setFlatAmount] = useState(1000000);
  const [flatRate, setFlatRate] = useState(8);
  const [flatTenure, setFlatTenure] = useState(3);

  // Additional Features State
  const [notifPrefs, setNotifPrefs] = useState({ sms: true, email: true, whatsapp: true });
  const [callbackForm, setCallbackForm] = useState({ name: 'Aarav Mehta', phone: '+91 98200 11223', topic: 'Business Loan', slot: 'Tomorrow, 11:00 AM - 1:00 PM' });
  const [connectorRegistered, setConnectorRegistered] = useState(false);
  const [connectorName, setConnectorName] = useState('');
  const [whatsappMessages, setWhatsappMessages] = useState([
    { from: 'bot', text: 'Namaste! Welcome to Finlix Capital. How can I assist you with your loan or application today?' },
  ]);
  const [waInput, setWaInput] = useState('');

  // --- Toast Helper ---
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // --- Derived Calculations ---
  const totalExistingEmi = useMemo(
    () => existingLoans.reduce((sum, l) => sum + Number(l.emi || 0), 0),
    [existingLoans]
  );
  const foir = useMemo(() => {
    if (!monthlyIncome) return 0;
    return Math.round((totalExistingEmi / monthlyIncome) * 100);
  }, [totalExistingEmi, monthlyIncome]);

  const maxEligibleAmount = useMemo(() => {
    const availableEmi = Math.max(0, monthlyIncome * 0.55 - totalExistingEmi);
    const r = 10.5 / 12 / 100;
    const n = 60;
    if (availableEmi <= 0) return 0;
    return Math.round(availableEmi * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n))));
  }, [monthlyIncome, totalExistingEmi]);

  const riskTag = creditScore >= 750 && foir <= 45 ? 'Low Risk' : creditScore >= 680 && foir <= 60 ? 'Moderate Risk' : 'High Risk';

  // EMI Calculator Math
  const emiCalc = useMemo(() => {
    const r = emiRate / 12 / 100;
    const n = emiTenure * 12;
    const emi = Math.round((emiAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    const totalPayable = emi * n;
    const totalInterest = totalPayable - emiAmount;
    const principalPct = Math.round((emiAmount / totalPayable) * 100);
    return { emi, totalPayable, totalInterest, principalPct };
  }, [emiAmount, emiRate, emiTenure]);

  // Eligibility Calculator Math
  const eligCalc = useMemo(() => {
    const availableEmi = Math.max(0, eligIncome * 0.5 - eligEmi);
    const r = eligRate / 12 / 100;
    const n = eligTenure * 12;
    const maxLoan = Math.round(availableEmi * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n))));
    return { availableEmi: Math.round(availableEmi), maxLoan: Math.max(0, maxLoan) };
  }, [eligIncome, eligEmi, eligRate, eligTenure]);

  // Interest Rate Flat vs Reducing Comparison
  const flatVsReducing = useMemo(() => {
    const flatTotalInterest = Math.round(flatAmount * (flatRate / 100) * flatTenure);
    const flatEmi = Math.round((flatAmount + flatTotalInterest) / (flatTenure * 12));
    const approxReducingRate = (flatRate * 1.82).toFixed(2);
    return { flatTotalInterest, flatEmi, approxReducingRate };
  }, [flatAmount, flatRate, flatTenure]);

  const filteredProducts = useMemo(() => {
    return FINANCIAL_PRODUCTS.filter((p) => {
      const matchCat = productCategory === 'All' || p.category === productCategory;
      const matchSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.desc.toLowerCase().includes(productSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [productSearch, productCategory]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // --- Handlers ---
  const handleApplyFromProduct = (productName) => {
    setWizardProducts((prev) => (prev.includes(productName) ? prev : [...prev, productName]));
    setActiveTab('apply');
    addToast(`${productName} added to your Loan Application`, 'info');
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    if (wizardProducts.length === 0) {
      addToast('Please select at least one loan product.', 'error');
      return;
    }
    const newId = `FLX-2026-${Math.floor(8500 + Math.random() * 1400)}`;
    const newApp = {
      id: newId,
      customerName: profile.name,
      company: company.name,
      products: [...wizardProducts],
      amount: Number(wizardAmount),
      tenure: Number(wizardTenure),
      purpose: wizardPurpose,
      status: 'Submitted',
      stepIndex: 0,
      date: '2026-12-17',
      kycStatus: panVerified && aadhaarVerified ? 'Verified' : 'Pending',
      creditScore,
      rm: { name: 'Rohan Sharma', phone: '+91 98201 44512', email: 'rohan.sharma@finlixcapital.in' },
      docs: kycDocs.map((d) => d.file),
      utr: '',
    };
    setApplications((prev) => [newApp, ...prev]);
    setSelectedTrackAppId(newId);
    setNotifications((prev) => [
      { id: Date.now(), title: `Application ${newId} Submitted`, desc: `Requested ${formatCompactINR(newApp.amount)} for ${newApp.products.join(', ')}.`, time: 'Just now', read: false },
      ...prev,
    ]);
    addToast(`Application ${newId} submitted successfully!`, 'success');
  };

  const handleUpdateAppStatus = (appId, newStatus) => {
    const stepMap = {
      Submitted: 0,
      'KYC Verified': 1,
      'Credit Assessment': 2,
      Underwriting: 3,
      Approved: 4,
      Disbursed: 5,
      Rejected: 0,
    };
    setApplications((prev) =>
      prev.map((a) =>
        a.id === appId
          ? {
              ...a,
              status: newStatus,
              stepIndex: stepMap[newStatus] ?? a.stepIndex,
              utr: newStatus === 'Disbursed' && !a.utr ? `UTRFLX${Math.floor(100000 + Math.random() * 900000)}` : a.utr,
            }
          : a
      )
    );
    setNotifications((prev) => [
      { id: Date.now(), title: `Status Updated: ${appId}`, desc: `Your application is now marked as ${newStatus}.`, time: 'Just now', read: false },
      ...prev,
    ]);
    addToast(`${appId} updated to ${newStatus}`, 'success');
  };

  const handleMockUpload = (categoryName) => {
    const fakeFile = `${categoryName.replace(/\s+/g, '_')}_${Math.floor(100 + Math.random() * 899)}.pdf`;
    setKycDocs((prev) => [
      { id: `doc-${Date.now()}`, name: categoryName, file: fakeFile, size: `${(0.4 + Math.random() * 2.1).toFixed(1)} MB`, status: 'Verified' },
      ...prev,
    ]);
    addToast(`Uploaded & verified ${fakeFile}`, 'success');
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!waInput.trim()) return;
    const msg = waInput.trim();
    setWhatsappMessages((prev) => [...prev, { from: 'user', text: msg }]);
    setWaInput('');
    setTimeout(() => {
      setWhatsappMessages((prev) => [
        ...prev,
        { from: 'bot', text: `Thanks for reaching out about "${msg}". Our dedicated RM Rohan Sharma will respond within 5 minutes.` },
      ]);
    }, 600);
  };

  // --- Sidebar Navigation Items ---
  const customerNav = [
    { id: 'hub', label: 'Product Hub (14)', icon: Layers },
    { id: 'apply', label: 'Apply & Track Loans', icon: FileText },
    { id: 'credit', label: 'Credit & CIBIL Check', icon: TrendingUp },
    { id: 'kyc', label: 'KYC Verification', icon: ShieldCheck },
    { id: 'kyb', label: 'Business / KYB', icon: Building2 },
    { id: 'calculators', label: 'Calculators & Tools', icon: Calculator },
    { id: 'profile', label: 'Profile & Support', icon: User },
  ];

  const trackedApp = applications.find((a) => a.id === selectedTrackAppId) || applications[0];

  // --- Render Helpers ---
  const renderBadge = (status) => {
    const styles = {
      Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      Disbursed: 'bg-blue-50 text-blue-700 border-blue-200',
      Underwriting: 'bg-amber-50 text-amber-700 border-amber-200',
      Submitted: 'bg-slate-100 text-slate-700 border-slate-200',
      Pending: 'bg-amber-50 text-amber-700 border-amber-200',
      Rejected: 'bg-red-50 text-red-700 border-red-200',
      'Low Risk': 'bg-emerald-50 text-emerald-700 border-emerald-200',
      'Moderate Risk': 'bg-amber-50 text-amber-700 border-amber-200',
      'High Risk': 'bg-red-50 text-red-700 border-red-200',
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status] || styles.Submitted}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col">
      {/* --- Top Header --- */}
      <header className="sticky top-0 z-30 bg-[#0F172A] text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {role === 'customer' && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-300"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('hub')}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Landmark className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight leading-none">
                  Finlix <span className="text-blue-400">Capital</span>
                </h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">Unified Lending Platform</p>
              </div>
            </div>
          </div>

          {/* Center Role Switcher */}
          <div className="hidden sm:flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setRole('customer')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'customer' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              Customer Portal
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                role === 'admin' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Admin Dashboard
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Role Switch */}
            <button
              onClick={() => setRole(role === 'customer' ? 'admin' : 'customer')}
              className="sm:hidden px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-blue-300"
            >
              {role === 'customer' ? 'Admin' : 'Customer'}
            </button>

            <button
              onClick={() => setShowCallbackModal(true)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" /> Request Callback
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg hover:bg-slate-800 text-slate-300 transition"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-[#0F172A]" />
                )}
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                  <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <span className="text-sm font-bold">Notifications ({unreadCount})</span>
                    <button
                      onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                      className="text-xs text-blue-600 font-medium hover:underline"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.map((n) => (
                      <div key={n.id} className={`p-3.5 text-xs ${n.read ? 'bg-white' : 'bg-blue-50/50'}`}>
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-semibold text-slate-800">{n.title}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                        </div>
                        <p className="text-slate-600 mt-1">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile / Login */}
            <button
              onClick={() => setShowAuthModal(true)}
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-xs font-bold text-blue-200">
                {profile.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <span className="hidden md:inline text-xs font-medium">{isLoggedIn ? profile.name : 'Login'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* --- Body Layout --- */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Customer Sidebar */}
        {role === 'customer' && (
          <aside
            className={`fixed lg:static inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 pt-20 lg:pt-6 pb-6 px-3 flex flex-col justify-between transition-transform duration-200 ${
              sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
            }`}
          >
            <nav className="space-y-1">
              <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Customer Portal
              </div>
              {customerNav.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Sidebar RM Quick Card */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-900 text-white">
              <div className="flex items-center gap-2 text-xs text-blue-300 font-semibold mb-2">
                <UserCheck className="w-4 h-4" /> Dedicated RM
              </div>
              <p className="text-sm font-bold">Rohan Sharma</p>
              <p className="text-xs text-slate-400 mt-0.5">+91 98201 44512</p>
              <button
                onClick={() => setShowWhatsApp(true)}
                className="mt-3 w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp RM
              </button>
            </div>
          </aside>
        )}

        {/* --- Main Content Area --- */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {role === 'admin' ? (
            /* ==================== 7. ADMIN DASHBOARD ==================== */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Admin Control Center</h2>
                  <p className="text-sm text-slate-500">Manage leads, underwriting, KYC compliance, and live disbursements.</p>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search customer, ref no..."
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                  />
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Applications', value: applications.length, sub: '+2 this week', icon: FileText, color: 'text-blue-600 bg-blue-50' },
                  { label: 'Active Leads', value: leads.filter((l) => !l.completed).length, sub: '4 pending follow-ups', icon: Users, color: 'text-indigo-600 bg-indigo-50' },
                  {
                    label: 'Total Disbursed',
                    value: formatCompactINR(applications.filter((a) => a.status === 'Disbursed').reduce((s, a) => s + a.amount, 0)),
                    sub: 'FY 2026-27',
                    icon: IndianRupee,
                    color: 'text-emerald-600 bg-emerald-50',
                  },
                  {
                    label: 'Pending KYC / Docs',
                    value: customers.filter((c) => c.kyc === 'Pending').length,
                    sub: 'Action required',
                    icon: ShieldCheck,
                    color: 'text-amber-600 bg-amber-50',
                  },
                ].map((kpi, i) => {
                  const Icon = kpi.icon;
                  return (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{kpi.label}</p>
                        <p className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</p>
                        <p className="text-xs text-slate-400 mt-1">{kpi.sub}</p>
                      </div>
                      <div className={`p-3 rounded-xl ${kpi.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Admin Sub-Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
                {[
                  { id: 'applications', label: 'Loan Applications' },
                  { id: 'leads', label: 'Lead Management' },
                  { id: 'customers', label: 'Customer Database' },
                  { id: 'disbursements', label: 'Disbursement Tracking' },
                  { id: 'reports', label: 'Application Reports' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setAdminTab(t.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                      adminTab === t.id ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Admin Tab Content */}
              {adminTab === 'applications' && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Ref No.</th>
                        <th className="px-4 py-3">Customer / Company</th>
                        <th className="px-4 py-3">Products</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Credit & KYC</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {applications
                        .filter(
                          (a) =>
                            a.id.toLowerCase().includes(adminSearch.toLowerCase()) ||
                            a.customerName.toLowerCase().includes(adminSearch.toLowerCase())
                        )
                        .map((app) => (
                          <tr key={app.id} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3.5 font-mono font-semibold text-blue-600">{app.id}</td>
                            <td className="px-4 py-3.5">
                              <div className="font-semibold text-slate-900">{app.customerName}</div>
                              <div className="text-xs text-slate-500">{app.company}</div>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex flex-wrap gap-1">
                                {app.products.map((p) => (
                                  <span key={p} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-medium">
                                    {p}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-4 py-3.5 font-semibold">{formatCompactINR(app.amount)}</td>
                            <td className="px-4 py-3.5">
                              <div className="text-xs font-semibold text-slate-700">CIBIL: {app.creditScore}</div>
                              <div className="mt-0.5">{renderBadge(app.kycStatus)}</div>
                            </td>
                            <td className="px-4 py-3.5">{renderBadge(app.status)}</td>
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setDocPreviewModal(app)}
                                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1"
                                >
                                  <Eye className="w-3.5 h-3.5" /> Docs
                                </button>
                                <select
                                  value={app.status}
                                  onChange={(e) => handleUpdateAppStatus(app.id, e.target.value)}
                                  className="px-2 py-1 rounded-lg border border-slate-200 text-xs font-medium bg-white"
                                >
                                  {['Submitted', 'KYC Verified', 'Credit Assessment', 'Underwriting', 'Approved', 'Disbursed', 'Rejected'].map((st) => (
                                    <option key={st} value={st}>{st}</option>
                                  ))}
                                </select>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'leads' && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Lead</th>
                        <th className="px-4 py-3">Product Interest</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Assign to Team</th>
                        <th className="px-4 py-3">Follow-up Reminder</th>
                        <th className="px-4 py-3">Done</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {leads.map((lead) => (
                        <tr key={lead.id} className={lead.completed ? 'opacity-60 bg-slate-50' : ''}>
                          <td className="px-4 py-3.5">
                            <div className="font-semibold text-slate-900">{lead.name}</div>
                            <div className="text-xs text-slate-500">{lead.phone}</div>
                          </td>
                          <td className="px-4 py-3.5 font-medium">{lead.product}</td>
                          <td className="px-4 py-3.5 font-semibold">{formatCompactINR(lead.amount)}</td>
                          <td className="px-4 py-3.5">
                            <select
                              value={lead.assignedTo}
                              onChange={(e) => {
                                const val = e.target.value;
                                setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, assignedTo: val } : l)));
                                addToast(`Assigned ${lead.name} to ${val}`, 'info');
                              }}
                              className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs bg-white"
                            >
                              {TEAM_MEMBERS.map((m) => (
                                <option key={m} value={m}>{m}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3.5 text-xs font-medium text-amber-700 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {lead.reminder}
                          </td>
                          <td className="px-4 py-3.5">
                            <input
                              type="checkbox"
                              checked={lead.completed}
                              onChange={() =>
                                setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, completed: !l.completed } : l)))
                              }
                              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'customers' && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Customer ID</th>
                        <th className="px-4 py-3">Name & Contact</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">CIBIL Score</th>
                        <th className="px-4 py-3">KYC Status</th>
                        <th className="px-4 py-3">Total Exposure</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {customers.map((c) => (
                        <tr key={c.id}>
                          <td className="px-4 py-3.5 font-mono text-xs text-slate-500">{c.id}</td>
                          <td className="px-4 py-3.5">
                            <div className="font-semibold text-slate-900">{c.name}</div>
                            <div className="text-xs text-slate-500">{c.email} • {c.phone}</div>
                          </td>
                          <td className="px-4 py-3.5">{c.type}</td>
                          <td className="px-4 py-3.5 font-bold text-slate-800">{c.cibil}</td>
                          <td className="px-4 py-3.5">{renderBadge(c.kyc)}</td>
                          <td className="px-4 py-3.5 font-semibold">{formatCompactINR(c.totalExposure)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'disbursements' && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Application Ref</th>
                        <th className="px-4 py-3">Borrower</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">UTR Reference</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {applications
                        .filter((a) => a.status === 'Approved' || a.status === 'Disbursed')
                        .map((a) => (
                          <tr key={a.id}>
                            <td className="px-4 py-3.5 font-mono font-semibold text-blue-600">{a.id}</td>
                            <td className="px-4 py-3.5 font-medium">{a.customerName}</td>
                            <td className="px-4 py-3.5 font-bold">{formatINR(a.amount)}</td>
                            <td className="px-4 py-3.5 font-mono text-xs text-slate-600">{a.utr || 'Pending Release'}</td>
                            <td className="px-4 py-3.5">{renderBadge(a.status)}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}

              {adminTab === 'reports' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" /> Applications by Category
                    </h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Business & Working Capital', pct: 46, color: 'bg-blue-600' },
                        { label: 'Retail & Secured', pct: 28, color: 'bg-emerald-500' },
                        { label: 'Commercial & Trade', pct: 18, color: 'bg-indigo-500' },
                        { label: 'Institutional & Special', pct: 8, color: 'bg-amber-500' },
                      ].map((bar) => (
                        <div key={bar.label}>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-700">{bar.label}</span>
                            <span className="text-slate-500">{bar.pct}%</span>
                          </div>
                          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 mb-2">Portfolio Summary</h3>
                      <p className="text-xs text-slate-500 mb-6">Real-time snapshot across Finlix Capital active channels.</p>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-500">Approval Rate</p>
                          <p className="text-2xl font-bold text-emerald-600 mt-1">74.2%</p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-500">Avg. TAT</p>
                          <p className="text-2xl font-bold text-blue-600 mt-1">3.4 Days</p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => addToast('Exported Q4 Portfolio Report (CSV)', 'success')}
                      className="mt-6 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" /> Export MIS Report
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ==================== CUSTOMER PORTAL ==================== */
            <>
              {/* 1. ALL FINANCIAL PRODUCTS UNDER ONE ROOF */}
              {activeTab === 'hub' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-[#0F172A] via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="max-w-xl">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-3">
                        <Sparkles className="w-3.5 h-3.5" /> 14 Financial Products • Instant Eligibility
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        All Financial Products Under One Roof
                      </h2>
                      <p className="text-slate-300 text-sm mt-2">
                        From Personal & Home Loans to Working Capital, Supply Chain Finance, and Structured Corporate Debt.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => setActiveTab('apply')}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold shadow-lg shadow-blue-600/30 transition"
                      >
                        Start Application
                      </button>
                      <button
                        onClick={() => setActiveTab('calculators')}
                        className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold border border-white/15 transition"
                      >
                        EMI Calculator
                      </button>
                    </div>
                  </div>

                  {/* Search & Filters */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {['All', 'Retail & Secured', 'Business & Working Capital', 'Commercial & Trade', 'Institutional & Special'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setProductCategory(cat)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                            productCategory === cat
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-60"
                      />
                    </div>
                  </div>

                  {/* Product Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">
                              {product.category}
                            </span>
                            <span className="text-xs font-bold text-emerald-600">{product.maxAmount} Max</span>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">
                            {product.name}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{product.desc}</p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <div className="flex justify-between text-xs mb-4">
                            <div>
                              <span className="text-slate-400 block">Interest Rate</span>
                              <span className="font-bold text-slate-800">{product.rate}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-slate-400 block">Tenure</span>
                              <span className="font-bold text-slate-800">{product.tenure}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleApplyFromProduct(product.name)}
                            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                          >
                            Apply Now <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. CREDIT & ELIGIBILITY CHECK */}
              {activeTab === 'credit' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">Credit & Eligibility Assessment</h2>
                      <p className="text-sm text-slate-500">Live CIBIL snapshot, FOIR repayment capacity, and risk analysis.</p>
                    </div>
                    <button
                      onClick={() => {
                        const updated = Math.min(850, Math.max(720, creditScore + (Math.random() > 0.5 ? 4 : -2)));
                        setCreditScore(updated);
                        addToast(`CIBIL score refreshed: ${updated}`, 'success');
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-2 self-start"
                    >
                      <RefreshCw className="w-4 h-4" /> Refresh Credit Score
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* CIBIL Arc Gauge */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-4">CIBIL Score Gauge</h3>
                      <svg viewBox="0 0 200 115" className="w-56">
                        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#E2E8F0" strokeWidth="18" strokeLinecap="round" />
                        <path
                          d="M 20 100 A 80 80 0 0 1 180 100"
                          fill="none"
                          stroke={creditScore >= 750 ? '#10B981' : '#F59E0B'}
                          strokeWidth="18"
                          strokeLinecap="round"
                          strokeDasharray="251.2"
                          strokeDashoffset={251.2 * (1 - (creditScore - 300) / 600)}
                        />
                        <text x="100" y="88" textAnchor="middle" className="fill-slate-900 text-4xl font-bold">{creditScore}</text>
                        <text x="100" y="108" textAnchor="middle" className="fill-emerald-600 text-xs font-bold uppercase">
                          {creditScore >= 750 ? 'Excellent' : 'Good'}
                        </text>
                      </svg>
                      <div className="mt-4">{renderBadge(riskTag)}</div>
                    </div>

                    {/* Eligibility Summary */}
                    <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                      <h3 className="font-bold text-slate-900">Repayment Capacity & FOIR</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                          <span className="text-xs text-blue-700 font-semibold">Max Eligible Loan</span>
                          <p className="text-xl font-bold text-blue-900 mt-1">{formatCompactINR(maxEligibleAmount)}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                          <span className="text-xs text-slate-500 font-semibold">FOIR Ratio</span>
                          <p className={`text-xl font-bold mt-1 ${foir > 50 ? 'text-amber-600' : 'text-emerald-600'}`}>{foir}%</p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                          <span className="text-xs text-slate-500 font-semibold">Monthly Income (₹)</span>
                          <input
                            type="number"
                            value={monthlyIncome}
                            onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                            className="w-full mt-1 bg-white border border-slate-200 rounded-lg px-2 py-1 text-sm font-bold"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                        {[
                          { label: 'On-Time Payments', value: '99.2%', ok: true },
                          { label: 'Credit Utilization', value: '24%', ok: true },
                          { label: 'Recent Inquiries (6M)', value: '2 Inquiries', ok: true },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center gap-2 text-xs bg-emerald-50/60 border border-emerald-100 p-3 rounded-xl">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <div>
                              <span className="text-slate-500 block">{item.label}</span>
                              <span className="font-bold text-slate-800">{item.value}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Existing Loans & EMIs */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900">Existing Loan & EMI Details</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead className="bg-slate-50 text-xs text-slate-500 uppercase border-b border-slate-200">
                          <tr>
                            <th className="px-4 py-2.5">Lender / Bank</th>
                            <th className="px-4 py-2.5">Loan Type</th>
                            <th className="px-4 py-2.5">Outstanding</th>
                            <th className="px-4 py-2.5">Monthly EMI</th>
                            <th className="px-4 py-2.5">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {existingLoans.map((l) => (
                            <tr key={l.id}>
                              <td className="px-4 py-3 font-medium">{l.bank}</td>
                              <td className="px-4 py-3">{l.type}</td>
                              <td className="px-4 py-3">{formatINR(l.outstanding)}</td>
                              <td className="px-4 py-3 font-semibold text-slate-900">{formatINR(l.emi)}</td>
                              <td className="px-4 py-3">
                                <button
                                  onClick={() => setExistingLoans((prev) => prev.filter((item) => item.id !== l.id))}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-3 border-t border-slate-100">
                      <input
                        placeholder="Bank name"
                        value={newLoan.bank}
                        onChange={(e) => setNewLoan({ ...newLoan, bank: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm"
                      />
                      <select
                        value={newLoan.type}
                        onChange={(e) => setNewLoan({ ...newLoan, type: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white"
                      >
                        <option>Personal Loan</option>
                        <option>Auto Loan</option>
                        <option>Home Loan</option>
                        <option>Business Loan</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Outstanding (₹)"
                        value={newLoan.outstanding}
                        onChange={(e) => setNewLoan({ ...newLoan, outstanding: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Monthly EMI (₹)"
                        value={newLoan.emi}
                        onChange={(e) => setNewLoan({ ...newLoan, emi: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm"
                      />
                      <button
                        onClick={() => {
                          if (!newLoan.bank || !newLoan.emi) return;
                          setExistingLoans((prev) => [...prev, { id: Date.now(), ...newLoan, outstanding: Number(newLoan.outstanding || 0), emi: Number(newLoan.emi) }]);
                          setNewLoan({ bank: '', type: 'Personal Loan', outstanding: '', emi: '' });
                          addToast('Existing loan added & FOIR updated', 'success');
                        }}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-1"
                      >
                        <Plus className="w-4 h-4" /> Add Loan
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. KYC VERIFICATION */}
              {activeTab === 'kyc' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">KYC Verification Center</h2>
                    <p className="text-sm text-slate-500">Complete PAN, Aadhaar e-KYC, Document Upload, and Bank Penny-Drop verification.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* PAN Verification */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">1. PAN Card Verification</h3>
                        {renderBadge(panVerified ? 'Verified' : 'Pending')}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={panInput}
                          onChange={(e) => {
                            setPanInput(e.target.value.toUpperCase());
                            setPanVerified(false);
                          }}
                          maxLength={10}
                          placeholder="ABCDE1234F"
                          className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono uppercase"
                        />
                        <button
                          onClick={() => {
                            if (/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panInput)) {
                              setPanVerified(true);
                              addToast('PAN verified via NSDL gateway', 'success');
                            } else {
                              addToast('Invalid PAN format (e.g. ABCDE1234F)', 'error');
                            }
                          }}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold"
                        >
                          Verify
                        </button>
                      </div>
                    </div>

                    {/* Aadhaar-Based KYC (Strictly Redacted) */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">2. Aadhaar-Based e-KYC</h3>
                        {renderBadge(aadhaarVerified ? 'Verified' : 'Pending')}
                      </div>
                      <p className="text-xs text-slate-500">
                        Verified securely via DigiLocker (where legally permitted). No numeric Aadhaar digits are stored or displayed.
                      </p>
                      <label className="flex items-start gap-2 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={aadhaarConsent}
                          onChange={(e) => setAadhaarConsent(e.target.checked)}
                          className="mt-0.5 rounded text-blue-600"
                        />
                        <span>I consent to fetch my identity & address proof via DigiLocker e-KYC.</span>
                      </label>
                      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs">
                        <span className="font-mono font-semibold text-emerald-900">[Aadhaar Redacted]</span>
                        <button
                          onClick={() => {
                            if (!aadhaarConsent) {
                              addToast('Please provide consent first', 'error');
                              return;
                            }
                            setAadhaarVerified(true);
                            addToast('e-KYC Verified via DigiLocker', 'success');
                          }}
                          className="text-emerald-700 font-bold hover:underline"
                        >
                          {aadhaarVerified ? 'e-KYC Verified via DigiLocker' : 'Launch DigiLocker'}
                        </button>
                      </div>
                    </div>

                    {/* Bank Penny-Drop */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">3. Bank Account (Penny-Drop)</h3>
                        {renderBadge(bankAccount.verified ? 'Verified' : 'Pending')}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          placeholder="Account Number"
                          value={bankAccount.number}
                          onChange={(e) => setBankAccount({ ...bankAccount, number: e.target.value, verified: false })}
                          className="px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono"
                        />
                        <input
                          placeholder="IFSC Code"
                          value={bankAccount.ifsc}
                          onChange={(e) => setBankAccount({ ...bankAccount, ifsc: e.target.value.toUpperCase(), verified: false })}
                          className="px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono uppercase"
                        />
                      </div>
                      <button
                        onClick={() => {
                          setBankAccount({ ...bankAccount, verified: true });
                          addToast('₹1 Penny-drop successful. Name matched: AARAV MEHTA', 'success');
                        }}
                        className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
                      >
                        Run Penny-Drop Verification
                      </button>
                    </div>

                    {/* Document Upload */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <h3 className="font-bold text-slate-900">4. Document Upload Dropzone</h3>
                      <div
                        onClick={() => handleMockUpload('Address Proof')}
                        className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl p-5 text-center cursor-pointer transition bg-slate-50"
                      >
                        <Upload className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <p className="text-sm font-semibold text-slate-700">Click to simulate PDF upload</p>
                        <p className="text-xs text-slate-400">PAN, Address Proof, Cancelled Cheque (Max 10MB)</p>
                      </div>
                      <div className="space-y-2">
                        {kycDocs.map((d) => (
                          <div key={d.id} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                            <div>
                              <span className="font-semibold text-slate-800">{d.file}</span>
                              <span className="text-slate-400 ml-2">{d.size}</span>
                            </div>
                            {renderBadge(d.status)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. COMPANY DETAILS & BUSINESS VERIFICATION (KYB) */}
              {activeTab === 'kyb' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Company Details & KYB Verification</h2>
                    <p className="text-sm text-slate-500">Corporate identity, CIN/GST lookups, financials, and promoter details.</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-500">Company / Business Name</label>
                      <input
                        value={company.name}
                        onChange={(e) => setCompany({ ...company, name: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500">Entity Type</label>
                      <select
                        value={company.type}
                        onChange={(e) => setCompany({ ...company, type: e.target.value })}
                        className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white"
                      >
                        <option>Private Limited</option>
                        <option>LLP</option>
                        <option>Proprietorship</option>
                        <option>Partnership</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500">Company PAN</label>
                      <input
                        value={company.pan}
                        onChange={(e) => setCompany({ ...company, pan: e.target.value.toUpperCase() })}
                        className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono uppercase"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500">CIN Number</label>
                      <div className="flex gap-2 mt-1">
                        <input
                          value={company.cin}
                          onChange={(e) => setCompany({ ...company, cin: e.target.value })}
                          className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                        />
                        <button
                          onClick={() => addToast('CIN verified via MCA21 registry', 'success')}
                          className="px-3 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold"
                        >
                          Verify
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500">GST Number</label>
                      <div className="flex gap-2 mt-1">
                        <input
                          value={company.gst}
                          onChange={(e) => setCompany({ ...company, gst: e.target.value })}
                          className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-mono"
                        />
                        <button
                          onClick={() => addToast('GSTIN Active & Verified', 'success')}
                          className="px-3 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold"
                        >
                          Verify
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs font-semibold text-slate-500">Vintage (Yrs)</label>
                        <input
                          type="number"
                          value={company.vintage}
                          onChange={(e) => setCompany({ ...company, vintage: Number(e.target.value) })}
                          className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500">Turnover (₹)</label>
                        <input
                          type="number"
                          value={company.turnover}
                          onChange={(e) => setCompany({ ...company, turnover: Number(e.target.value) })}
                          className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Financial Uploads */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => handleMockUpload('Balance Sheet FY26')}
                      className="p-5 bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl text-left flex items-center gap-4 transition"
                    >
                      <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Upload className="w-5 h-5" /></div>
                      <div>
                        <p className="font-bold text-sm text-slate-900">Upload Balance Sheet & P&L</p>
                        <p className="text-xs text-slate-500">Audited PDFs for last 2 financial years</p>
                      </div>
                    </button>
                    <button
                      onClick={() => handleMockUpload('Bank Statement 12M')}
                      className="p-5 bg-white border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl text-left flex items-center gap-4 transition"
                    >
                      <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600"><Upload className="w-5 h-5" /></div>
                      <div>
                        <p className="font-bold text-sm text-slate-900">Upload 12-Month Bank Statement</p>
                        <p className="text-xs text-slate-500">Primary current account e-statement (PDF)</p>
                      </div>
                    </button>
                  </div>

                  {/* Directors / Promoters */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900">Director / Promoter Details</h3>
                    <div className="space-y-2">
                      {directors.map((d) => (
                        <div key={d.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm">
                          <div>
                            <span className="font-bold text-slate-900">{d.name}</span>
                            <span className="text-xs text-slate-500 ml-3 font-mono">DIN: {d.din}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">
                              {d.share}% Share
                            </span>
                            <button onClick={() => setDirectors((prev) => prev.filter((x) => x.id !== d.id))} className="text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                      <input
                        placeholder="Director Name"
                        value={newDirector.name}
                        onChange={(e) => setNewDirector({ ...newDirector, name: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm"
                      />
                      <input
                        placeholder="DIN Number"
                        value={newDirector.din}
                        onChange={(e) => setNewDirector({ ...newDirector, din: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Shareholding %"
                        value={newDirector.share}
                        onChange={(e) => setNewDirector({ ...newDirector, share: e.target.value })}
                        className="px-3 py-2 border border-slate-200 rounded-xl text-sm"
                      />
                      <button
                        onClick={() => {
                          if (!newDirector.name) return;
                          setDirectors((prev) => [...prev, { id: Date.now(), ...newDirector, share: Number(newDirector.share || 0) }]);
                          setNewDirector({ name: '', din: '', share: '' });
                          addToast('Director added', 'success');
                        }}
                        className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold"
                      >
                        Add Director
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 6. LOAN APPLICATION & TRACKING */}
              {activeTab === 'apply' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Loan Application & Live Tracker</h2>
                    <p className="text-sm text-slate-500">Apply for one or multiple financial products and track status in real time.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Multi-Product Application Form */}
                    <form onSubmit={handleSubmitApplication} className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                      <h3 className="font-bold text-slate-900">New Loan Application</h3>
                      <div>
                        <label className="text-xs font-semibold text-slate-500 block mb-2">
                          Select Multiple Products ({wizardProducts.length} selected)
                        </label>
                        <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-xl p-2 space-y-1 bg-slate-50">
                          {FINANCIAL_PRODUCTS.map((p) => (
                            <label key={p.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white cursor-pointer text-xs">
                              <input
                                type="checkbox"
                                checked={wizardProducts.includes(p.name)}
                                onChange={() =>
                                  setWizardProducts((prev) =>
                                    prev.includes(p.name) ? prev.filter((x) => x !== p.name) : [...prev, p.name]
                                  )
                                }
                                className="rounded text-blue-600"
                              />
                              <span className="font-medium text-slate-800">{p.name}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-slate-500">Amount (₹)</label>
                          <input
                            type="number"
                            value={wizardAmount}
                            onChange={(e) => setWizardAmount(e.target.value)}
                            className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-500">Tenure (Months)</label>
                          <input
                            type="number"
                            value={wizardTenure}
                            onChange={(e) => setWizardTenure(e.target.value)}
                            className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-semibold"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500">Purpose of Loan</label>
                        <textarea
                          rows={2}
                          value={wizardPurpose}
                          onChange={(e) => setWizardPurpose(e.target.value)}
                          className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-md shadow-blue-600/20"
                      >
                        Submit Application
                      </button>
                    </form>

                    {/* Live Tracker Stepper & History */}
                    <div className="lg:col-span-3 space-y-6">
                      {trackedApp && (
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <span className="text-xs font-mono font-bold text-blue-600">{trackedApp.id}</span>
                              <h3 className="text-lg font-bold text-slate-900">{trackedApp.products.join(' + ')}</h3>
                              <p className="text-xs text-slate-500">{formatINR(trackedApp.amount)} • {trackedApp.tenure} Months</p>
                            </div>
                            {renderBadge(trackedApp.status)}
                          </div>

                          {/* Visual Stepper */}
                          <div className="flex items-center justify-between gap-1 overflow-x-auto pb-2">
                            {APP_STEPS.map((step, idx) => {
                              const done = idx <= trackedApp.stepIndex && trackedApp.status !== 'Rejected';
                              return (
                                <div key={step} className="flex-1 min-w-[78px] flex flex-col items-center text-center">
                                  <div
                                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 ${
                                      done ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                                    }`}
                                  >
                                    {done ? <Check className="w-4 h-4" /> : idx + 1}
                                  </div>
                                  <span className={`text-[10px] font-semibold ${done ? 'text-slate-900' : 'text-slate-400'}`}>
                                    {step}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* History Table */}
                      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                        <div className="px-5 py-3.5 border-b border-slate-100 font-bold text-sm text-slate-900">
                          Application History
                        </div>
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-slate-50 text-slate-500 uppercase">
                            <tr>
                              <th className="px-4 py-2.5">Ref No.</th>
                              <th className="px-4 py-2.5">Products</th>
                              <th className="px-4 py-2.5">Amount</th>
                              <th className="px-4 py-2.5">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {applications.map((a) => (
                              <tr
                                key={a.id}
                                onClick={() => setSelectedTrackAppId(a.id)}
                                className={`cursor-pointer hover:bg-blue-50/40 ${selectedTrackAppId === a.id ? 'bg-blue-50/70' : ''}`}
                              >
                                <td className="px-4 py-3 font-mono font-semibold text-blue-600">{a.id}</td>
                                <td className="px-4 py-3 font-medium">{a.products.join(', ')}</td>
                                <td className="px-4 py-3 font-semibold">{formatCompactINR(a.amount)}</td>
                                <td className="px-4 py-3">{renderBadge(a.status)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 8. CALCULATORS & TOOLS */}
              {activeTab === 'calculators' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Financial Calculators</h2>
                    <p className="text-sm text-slate-500">Interactive EMI, Loan Eligibility, and Interest Rate comparison tools.</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'emi', label: 'EMI Calculator' },
                      { id: 'eligibility', label: 'Loan Eligibility' },
                      { id: 'interest', label: 'Flat vs Reducing Rate' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setCalcTab(t.id)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                          calcTab === t.id ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {calcTab === 'emi' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="space-y-5">
                        <div>
                          <div className="flex justify-between text-sm font-semibold mb-1">
                            <span>Loan Amount</span>
                            <span className="text-blue-600">{formatINR(emiAmount)}</span>
                          </div>
                          <input type="range" min={100000} max={50000000} step={50000} value={emiAmount} onChange={(e) => setEmiAmount(Number(e.target.value))} className="w-full accent-blue-600" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm font-semibold mb-1">
                            <span>Interest Rate (p.a.)</span>
                            <span className="text-blue-600">{emiRate}%</span>
                          </div>
                          <input type="range" min={7} max={24} step={0.1} value={emiRate} onChange={(e) => setEmiRate(Number(e.target.value))} className="w-full accent-blue-600" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm font-semibold mb-1">
                            <span>Tenure (Years)</span>
                            <span className="text-blue-600">{emiTenure} Yrs</span>
                          </div>
                          <input type="range" min={1} max={30} step={1} value={emiTenure} onChange={(e) => setEmiTenure(Number(e.target.value))} className="w-full accent-blue-600" />
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-center space-y-4">
                        <div className="text-center">
                          <p className="text-xs font-semibold text-slate-500 uppercase">Monthly EMI</p>
                          <p className="text-4xl font-bold text-slate-900 mt-1">{formatINR(emiCalc.emi)}</p>
                        </div>
                        <div className="w-full h-3 rounded-full overflow-hidden flex bg-amber-400">
                          <div className="bg-blue-600 h-full" style={{ width: `${emiCalc.principalPct}%` }} />
                        </div>
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-blue-700">Principal: {formatCompactINR(emiAmount)}</span>
                          <span className="text-amber-700">Interest: {formatCompactINR(emiCalc.totalInterest)}</span>
                        </div>
                        <div className="pt-3 border-t border-slate-200 flex justify-between text-sm font-bold">
                          <span>Total Payable</span>
                          <span>{formatINR(emiCalc.totalPayable)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {calcTab === 'eligibility' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-500">Monthly Net Income (₹)</label>
                          <input type="number" value={eligIncome} onChange={(e) => setEligIncome(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-500">Existing Monthly EMIs (₹)</label>
                          <input type="number" value={eligEmi} onChange={(e) => setEligEmi(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs font-semibold text-slate-500">Interest Rate (%)</label>
                            <input type="number" step="0.1" value={eligRate} onChange={(e) => setEligRate(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-slate-500">Tenure (Years)</label>
                            <input type="number" value={eligTenure} onChange={(e) => setEligTenure(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                          </div>
                        </div>
                      </div>
                      <div className="bg-emerald-50 rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-emerald-200">
                        <p className="text-xs font-bold text-emerald-700 uppercase">Estimated Maximum Loan Eligibility</p>
                        <p className="text-4xl font-bold text-emerald-900 mt-2">{formatCompactINR(eligCalc.maxLoan)}</p>
                        <p className="text-xs text-emerald-700 mt-2">Available EMI Capacity: {formatINR(eligCalc.availableEmi)} / mo</p>
                      </div>
                    </div>
                  )}

                  {calcTab === 'interest' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-500">Loan Amount (₹)</label>
                          <input type="number" value={flatAmount} onChange={(e) => setFlatAmount(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs font-semibold text-slate-500">Flat Rate (%)</label>
                            <input type="number" step="0.1" value={flatRate} onChange={(e) => setFlatRate(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-slate-500">Tenure (Yrs)</label>
                            <input type="number" value={flatTenure} onChange={(e) => setFlatTenure(Number(e.target.value))} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-bold" />
                          </div>
                        </div>
                      </div>
                      <div className="bg-slate-50 rounded-2xl p-6 space-y-3 border border-slate-200">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Flat Rate Monthly EMI</span>
                          <span className="font-bold">{formatINR(flatVsReducing.flatEmi)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Total Flat Interest</span>
                          <span className="font-bold">{formatINR(flatVsReducing.flatTotalInterest)}</span>
                        </div>
                        <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
                          <span className="text-xs font-semibold text-slate-500">Equivalent Reducing Balance Rate</span>
                          <span className="text-xl font-bold text-blue-600">~{flatVsReducing.approxReducingRate}% p.a.</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. PROFILE, NOTIFICATIONS & CONNECTOR REFERRAL */}
              {activeTab === 'profile' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900">Customer Profile Management</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-500">Full Name</label>
                        <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500">Email Address</label>
                        <input value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-500">Mobile Number</label>
                        <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm" />
                      </div>
                    </div>
                    <button onClick={() => addToast('Profile updated successfully', 'success')} className="px-5 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold">
                      Save Changes
                    </button>

                    <div className="pt-4 border-t border-slate-100 space-y-2">
                      <h4 className="text-xs font-bold uppercase text-slate-500">Automated Notification Preferences</h4>
                      {['sms', 'email', 'whatsapp'].map((ch) => (
                        <label key={ch} className="flex items-center justify-between text-sm py-1">
                          <span className="capitalize font-medium">{ch} Alerts & Updates</span>
                          <input
                            type="checkbox"
                            checked={notifPrefs[ch]}
                            onChange={() => setNotifPrefs((p) => ({ ...p, [ch]: !p[ch] }))}
                            className="w-4 h-4 rounded text-blue-600"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Referral / Connector Registration */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <Share2 className="w-5 h-5 text-blue-600" /> Referral / Connector Program
                    </h3>
                    <p className="text-xs text-slate-500">
                      Earn up to 1.25% payout on every disbursed Business, Home, or LAP loan referred through your code.
                    </p>
                    {connectorRegistered ? (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                          <div>
                            <span className="text-xs text-blue-600 font-semibold">Your Referral Code</span>
                            <p className="font-mono text-lg font-bold text-blue-900">FLX-PARTNER-2026</p>
                          </div>
                          <button onClick={() => addToast('Referral code copied!', 'info')} className="p-2 bg-white rounded-lg border border-blue-200 text-blue-600">
                            <Copy className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between text-xs">
                          <span>Pending Payout</span>
                          <span className="font-bold text-emerald-600">₹42,500</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <input
                          placeholder="Partner / Firm Name"
                          value={connectorName}
                          onChange={(e) => setConnectorName(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm"
                        />
                        <button
                          onClick={() => {
                            setConnectorRegistered(true);
                            addToast('Registered as Finlix Capital Connector!', 'success');
                          }}
                          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold"
                        >
                          Activate Partner Code
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* --- Auth Modal (Mobile & Email OTP + Password) --- */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
            <button onClick={() => setShowAuthModal(false)} className="absolute right-4 top-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Finlix Account & OTP Verification</h3>
              <p className="text-xs text-slate-500 mt-1">Secure login via Mobile/Email OTP or Password.</p>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button onClick={() => setAuthMode('otp')} className={`flex-1 py-1.5 rounded-lg text-xs font-semibold ${authMode === 'otp' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}>
                OTP Verification
              </button>
              <button onClick={() => setAuthMode('password')} className={`flex-1 py-1.5 rounded-lg text-xs font-semibold ${authMode === 'password' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}>
                Password Login
              </button>
            </div>

            {authMode === 'otp' ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600">Mobile Number OTP</label>
                  <div className="flex gap-2">
                    <input value={authMobile} onChange={(e) => setAuthMobile(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm" />
                    <button onClick={() => { setMobileOtpSent(true); addToast('Simulated OTP sent: 123456', 'info'); }} className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold">
                      Send OTP
                    </button>
                  </div>
                  {mobileOtpSent && (
                    <div className="flex gap-2">
                      <input placeholder="6-digit OTP" value={mobileOtpInput} onChange={(e) => setMobileOtpInput(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono" />
                      <button onClick={() => { addToast('Mobile number verified!', 'success'); setIsLoggedIn(true); }} className="px-3 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold">
                        Verify
                      </button>
                    </div>
                  )}
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <label className="text-xs font-semibold text-slate-600">Email OTP</label>
                  <div className="flex gap-2">
                    <input value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm" />
                    <button onClick={() => { setEmailOtpSent(true); addToast('Simulated Email OTP sent: 654321', 'info'); }} className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold">
                      Send OTP
                    </button>
                  </div>
                  {emailOtpSent && (
                    <div className="flex gap-2">
                      <input placeholder="6-digit OTP" value={emailOtpInput} onChange={(e) => setEmailOtpInput(e.target.value)} className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono" />
                      <button onClick={() => addToast('Email verified!', 'success')} className="px-3 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold">
                        Verify
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <input placeholder="Email or Mobile" defaultValue={authEmail} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm" />
                <input type="password" placeholder="Password" defaultValue="••••••••" className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm" />
                <button
                  onClick={() => {
                    setIsLoggedIn(true);
                    setShowAuthModal(false);
                    addToast('Authenticated securely', 'success');
                  }}
                  className="w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- Callback Request Modal --- */}
      {showCallbackModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 relative">
            <button onClick={() => setShowCallbackModal(false)} className="absolute right-4 top-4 text-slate-400">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-slate-900">Request a Callback</h3>
            <input value={callbackForm.name} onChange={(e) => setCallbackForm({ ...callbackForm, name: e.target.value })} placeholder="Name" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm" />
            <input value={callbackForm.phone} onChange={(e) => setCallbackForm({ ...callbackForm, phone: e.target.value })} placeholder="Phone" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm" />
            <select value={callbackForm.slot} onChange={(e) => setCallbackForm({ ...callbackForm, slot: e.target.value })} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white">
              <option>Today, 4:00 PM - 6:00 PM</option>
              <option>Tomorrow, 11:00 AM - 1:00 PM</option>
              <option>Tomorrow, 2:00 PM - 5:00 PM</option>
            </select>
            <button
              onClick={() => {
                setShowCallbackModal(false);
                addToast(`Callback scheduled for ${callbackForm.slot}`, 'success');
              }}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold"
            >
              Confirm Callback
            </button>
          </div>
        </div>
      )}

      {/* --- Admin Document Viewer Modal --- */}
      {docPreviewModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 relative">
            <button onClick={() => setDocPreviewModal(null)} className="absolute right-4 top-4 text-slate-400">
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-bold text-slate-900">Documents for {docPreviewModal.id}</h3>
            <div className="space-y-2">
              {docPreviewModal.docs.map((doc) => (
                <div key={doc} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 text-sm">
                  <span className="font-medium text-slate-700">{doc}</span>
                  <span className="text-xs font-bold text-emerald-600">Verified</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* --- Floating WhatsApp Widget --- */}
      <div className="fixed bottom-5 right-5 z-40">
        {showWhatsApp && (
          <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <div>
                  <p className="text-sm font-bold leading-none">Finlix WhatsApp Desk</p>
                  <p className="text-[10px] text-emerald-100 mt-0.5">Online • Replies instantly</p>
                </div>
              </div>
              <button onClick={() => setShowWhatsApp(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="p-3 h-52 overflow-y-auto space-y-2 bg-slate-50 text-xs">
              {whatsappMessages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`px-3 py-2 rounded-xl max-w-[85%] ${m.from === 'user' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-800'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendWhatsApp} className="p-2 border-t border-slate-200 flex gap-2">
              <input
                value={waInput}
                onChange={(e) => setWaInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none"
              />
              <button type="submit" className="p-2 bg-emerald-600 text-white rounded-lg">
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
        <button
          onClick={() => setShowWhatsApp(!showWhatsApp)}
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center transition transform hover:scale-105"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      </div>

      {/* --- Toast Notifications --- */}
      <ToastContainer toasts={toasts} removeToast={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </div>
  );
}