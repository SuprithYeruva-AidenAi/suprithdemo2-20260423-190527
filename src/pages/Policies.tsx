import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HelpCircle, Bell, User, ChevronDown, ChevronUp, Search,
  Home, Shield, File, Settings, LayoutDashboard, ChevronRight, Plane, Car, AlertCircle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { findIssuedPolicies, UOITimeoutError, UOIUnavailableError, UOIUpstreamError } from '../api/uoi';

const STATUS_OPTIONS = ['All', 'In Force', 'Renewal Due', 'Expired'];

// SCRUM-19 error string table
function classifyError(e: unknown): string {
  if (e instanceof UOITimeoutError)
    return 'The service timed out. Please try again.';
  if (e instanceof UOIUnavailableError)
    return 'The service is temporarily unavailable. Please try again shortly.';
  if (e instanceof UOIUpstreamError)
    return `Something went wrong (${(e as UOIUpstreamError).code}). Please try again.`;
  return 'Something went wrong. Please try again.';
}

// Response shape per spec: {data: [{PolicyNo, Product, StartDate, EndDate, PremiumPaid, SubmissionDateTime, AgentType}]}
type PolicyItem = {
  PolicyNo: string;
  Product?: string;
  StartDate?: string;
  EndDate?: string;
  PremiumPaid?: string | number;
  SubmissionDateTime?: string;
  AgentType?: string;
  PolicyStatus?: string;
  [k: string]: unknown;
};

function extractItems(res: Record<string, unknown>): PolicyItem[] {
  // Primary shape: {data: [...]}
  if (Array.isArray((res as Record<string, unknown>)?.['data'])) {
    return (res as Record<string, unknown>)['data'] as PolicyItem[];
  }
  // Fallback shapes
  const candidates = [
    res?.['orders'],
    res?.['items'],
    res?.['policies'],
    res?.['result'],
    res?.['Results'],
    res?.['records'],
  ];
  for (const c of candidates) {
    if (Array.isArray(c)) return c as PolicyItem[];
  }
  if (Array.isArray(res)) return res as PolicyItem[];
  return [];
}

function deriveProductLabel(item: PolicyItem): string {
  // item.Product is the canonical field per spec
  if (item.Product) return String(item.Product);
  return 'Other';
}

function deriveStatus(item: PolicyItem): string {
  const raw = String(item.PolicyStatus ?? item['Status'] ?? '').toLowerCase();
  if (raw.includes('force') || raw === 'active' || raw === 'inforce') return 'In Force';
  if (raw.includes('renewal') || raw === 'renewal due') return 'Renewal Due';
  if (raw.includes('expir') || raw === 'lapsed') return 'Expired';
  // Default to In Force if no status info
  return 'In Force';
}

function statusTagColor(status: string): string {
  if (status === 'In Force') return 'bg-[#d8ffe2] text-[#1e7e34]';
  if (status === 'Renewal Due') return 'bg-[#f8f1da] text-[#856404]';
  if (status === 'Expired') return 'bg-[#fce8e6] text-[#c62828]';
  return 'bg-[#f5f5f5] text-[#6e6e6e]';
}

function ProductIcon({ product }: { product: string }) {
  const lower = product.toLowerCase();
  if (lower.includes('car') || lower.includes('motor') || lower.includes('unicar')) return <Car className="w-[24px] h-[24px] text-[#212121]" />;
  if (lower.includes('home') || lower.includes('insurehome')) return <Home className="w-[24px] h-[24px] text-[#212121]" />;
  if (lower.includes('helper') || lower.includes('unihelper')) return <User className="w-[24px] h-[24px] text-[#212121]" />;
  return <Plane className="w-[24px] h-[24px] text-[#212121]" />;
}

function MastercardIcon() {
  return (
    <svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="34" height="24" rx="4" fill="#f5f5f5" />
      <circle cx="13" cy="12" r="7" fill="#EB001B" />
      <circle cx="21" cy="12" r="7" fill="#F79E1B" />
      <path d="M17 6.8a7 7 0 0 1 0 10.4A7 7 0 0 1 17 6.8z" fill="#FF5F00" />
    </svg>
  );
}

function PolicyCard({ item, onView, onClaim }: {
  item: PolicyItem;
  onView: () => void;
  onClaim: () => void;
}) {
  const status = deriveStatus(item);
  const tagColor = statusTagColor(status);
  // Use PolicyNo as the canonical policy number
  const policyNo = String(item.PolicyNo ?? '');
  const productName = deriveProductLabel(item);
  // StartDate → effective date, EndDate → expiry date
  const startDate = String(item.StartDate ?? '');
  const endDate = String(item.EndDate ?? '');
  const coveragePeriod = startDate && endDate ? `${startDate} - ${endDate}` : (startDate || endDate || 'N/A');
  const premium = item.PremiumPaid != null ? `$${item.PremiumPaid}` : 'N/A';
  const insuredName = String(item['InsuredName'] ?? item['InsuredPerson'] ?? item['PolicyholderName'] ?? 'N/A');

  return (
    <div className="flex flex-row items-start gap-[24px] p-[24px] bg-white rounded-[8px] border border-[#000000]">
      {/* Left: details */}
      <div className="flex flex-col gap-[24px] flex-1">
        <div className="flex flex-col gap-[4px]">
          <div className="flex flex-row items-center gap-[8px]">
            <span className="text-[18px] font-medium leading-[27px] text-[#212121] font-[Noto_Sans]">{productName}</span>
            <span className={`text-[12px] font-medium px-[8px] py-[2px] rounded-[12px] font-[Noto_Sans] ${tagColor}`}>{status}</span>
          </div>
          <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Policy No: {policyNo}</span>
        </div>
        <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Insured Person(s)</span>
            <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{insuredName}</span>
          </div>
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Coverage Period</span>
            <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{coveragePeriod}</span>
          </div>
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Premium Amount</span>
            <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{premium}</span>
          </div>
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Premium Due Date</span>
            <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{String(item['PremiumDueDate'] ?? 'N/A')}</span>
          </div>
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Recurring Payment</span>
            <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{String(item['RecurringPayment'] ?? 'N/A')}</span>
          </div>
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Payment Method</span>
            <div className="flex flex-row items-center gap-[8px]">
              <MastercardIcon />
              <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{String(item['PaymentMethod'] ?? item['CardLast4'] ?? 'N/A')}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Right: action buttons */}
      <div className="flex flex-col gap-[12px] shrink-0 w-[126px]">
        {status === 'Renewal Due' && (
          <button
            onClick={onView}
            className="flex items-center justify-center px-[12px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity w-full"
          >
            <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Renew</span>
          </button>
        )}
        <button
          onClick={onClaim}
          className={`flex items-center justify-center px-[12px] py-[12px] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity w-full ${
            status === 'Renewal Due' ? 'bg-white border border-[#005eb8]' : 'bg-[#005eb8]'
          }`}
        >
          <span className={`text-[16px] font-medium leading-[24px] font-[Noto_Sans] ${
            status === 'Renewal Due' ? 'text-[#005eb8]' : 'text-white'
          }`}>Submit Claim</span>
        </button>
        <button
          onClick={onView}
          className="flex items-center justify-center px-[12px] py-[12px] bg-white rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity w-full"
        >
          <span className="text-[16px] font-medium leading-[24px] text-[#005eb8] font-[Noto_Sans]">View Policy</span>
        </button>
      </div>
    </div>
  );
}

type GroupedSection = {
  key: string;
  label: string;
  product: string;
  items: PolicyItem[];
};

function groupByProduct(items: PolicyItem[]): GroupedSection[] {
  const map = new Map<string, GroupedSection>();
  for (const item of items) {
    const label = deriveProductLabel(item);
    if (!map.has(label)) {
      map.set(label, { key: label, label, product: label, items: [] });
    }
    map.get(label)!.items.push(item);
  }
  return Array.from(map.values());
}

export default function Policies() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // API data state
  const [allItems, setAllItems] = useState<PolicyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);

  // Filter state (client-side)
  const [policyFilter, setPolicyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [policyDropdownOpen, setPolicyDropdownOpen] = useState(false);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);

  // Section expand state
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  // Mount guard
  const mountedRef = useRef(false);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    // Use findIssuedPolicies per spec
    findIssuedPolicies<Record<string, unknown>>({ PageSize: 100, PageNo: 1 }, ctrl.signal)
      .then((res) => {
        const rows: PolicyItem[] = extractItems(res);
        setAllItems(rows);
        // Default expand all sections
        const expanded: Record<string, boolean> = {};
        groupByProduct(rows).forEach(s => { expanded[s.key] = true; });
        setExpandedSections(expanded);
      })
      .catch((e) => {
        if (e?.name === 'AbortError') return;
        setError(classifyError(e));
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      // Reset to full list
      const ctrl = new AbortController();
      setLoading(true);
      setError(null);
      findIssuedPolicies<Record<string, unknown>>({ PageSize: 100, PageNo: 1 }, ctrl.signal)
        .then((res) => setAllItems(extractItems(res)))
        .catch((e) => { if (e?.name !== 'AbortError') setError(classifyError(e)); })
        .finally(() => setLoading(false));
      return;
    }
    setSearching(true);
    setError(null);
    const ctrl = new AbortController();
    try {
      const res = await findIssuedPolicies<Record<string, unknown>>({ query: searchQuery.trim() }, ctrl.signal);
      setAllItems(extractItems(res));
    } catch (e: unknown) {
      if ((e as { name?: string })?.name === 'AbortError') return;
      setError(classifyError(e));
    } finally {
      setSearching(false);
    }
  };

  const handleRetry = () => {
    mountedRef.current = false;
    setAllItems([]);
    setError(null);
    setLoading(true);
    const ctrl = new AbortController();
    findIssuedPolicies<Record<string, unknown>>({ PageSize: 100, PageNo: 1 }, ctrl.signal)
      .then((res) => {
        const rows = extractItems(res);
        setAllItems(rows);
        const expanded: Record<string, boolean> = {};
        groupByProduct(rows).forEach(s => { expanded[s.key] = true; });
        setExpandedSections(expanded);
      })
      .catch((e) => { if (e?.name !== 'AbortError') setError(classifyError(e)); })
      .finally(() => { setLoading(false); mountedRef.current = true; });
  };

  // Derive policy filter options from data
  const productLabels = Array.from(new Set(allItems.map(deriveProductLabel)));
  const policyFilterOptions = ['All', ...productLabels];

  // Client-side filtering
  const filteredItems = allItems.filter(item => {
    const label = deriveProductLabel(item);
    const status = deriveStatus(item);
    if (policyFilter !== 'All' && label !== policyFilter) return false;
    if (statusFilter !== 'All' && status !== statusFilter) return false;
    return true;
  });

  const sections = groupByProduct(filteredItems);

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const mainBg = {
    background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
  };

  return (
    <div className="h-screen w-full flex flex-row overflow-hidden font-[Noto_Sans]">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main column */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="flex flex-row items-center px-[24px] py-[12px] bg-white border-b border-[#000000] shrink-0">
          <div className="flex flex-row items-center justify-end gap-[20px] flex-1">
            <button onClick={() => navigate('/help')} className="cursor-pointer hover:opacity-70">
              <HelpCircle className="w-[24px] h-[24px] text-[#212121]" />
            </button>
            <button className="cursor-pointer hover:opacity-70">
              <Bell className="w-[24px] h-[24px] text-[#212121]" />
            </button>
            <div className="w-[1px] h-[32px] bg-[#000000]/[0.09] rounded-full" />
            <div className="flex flex-row items-center gap-[8px] cursor-pointer">
              <div className="w-[32px] h-[32px] rounded-full bg-[#b3d1ff] flex items-center justify-center">
                <User className="w-[18px] h-[18px] text-[#005eb8]" />
              </div>
              <span className="text-[14px] font-medium text-[#212121]">CW</span>
              <ChevronDown className="w-[16px] h-[16px] text-[#212121]" />
            </div>
          </div>
        </header>

        {/* Scrollable main */}
        <main className="flex-1 overflow-y-auto" style={mainBg}>
          <div className="max-w-[980px] mx-auto px-[32px] pt-[48px] pb-[100px] flex flex-col gap-[28px]">

            {/* Breadcrumbs */}
            <div className="flex flex-row items-center gap-[4px]">
              <button onClick={() => navigate('/dashboard')} className="flex flex-row items-center gap-[4px] cursor-pointer hover:opacity-70">
                <LayoutDashboard className="w-[14px] h-[14px] text-[#6e6e6e]" />
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Dashboard</span>
              </button>
              <ChevronRight className="w-[10px] h-[10px] text-[#6e6e6e]" />
              <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">Policies</span>
            </div>

            {/* Error banner */}
            {error && (
              <div className="flex flex-row items-center justify-between gap-[12px] px-[16px] py-[12px] bg-[#fff3cd] border border-[#ffc107] rounded-[8px]">
                <div className="flex flex-row items-center gap-[8px]">
                  <AlertCircle className="w-[16px] h-[16px] text-[#856404] shrink-0" />
                  <span className="text-[14px] text-[#856404] font-[Noto_Sans]">{error}</span>
                </div>
                <button
                  onClick={handleRetry}
                  className="text-[14px] font-medium text-[#005eb8] underline cursor-pointer hover:opacity-80 shrink-0"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Title + Buy Policy + Search */}
            <div className="flex flex-col gap-[24px]">
              <div className="flex flex-row items-center gap-[12px]">
                <div className="flex-1">
                  <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121] font-[Noto_Sans]">Policies</h1>
                </div>
                <button
                  onClick={() => navigate('/policies/buy')}
                  className="flex items-center justify-center px-[16px] py-[12px] gap-[10px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Buy Policy</span>
                </button>
              </div>

              {/* Search box */}
              <div className="flex flex-row items-center gap-[12px]">
                <div className="flex flex-row items-center flex-1 h-[45px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] gap-[8px]">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleSearch(); }}
                    placeholder="Search policies..."
                    className="flex-1 text-[14px] leading-[21px] text-[#212121] bg-transparent outline-none placeholder:text-[#8d8d8d] font-[Noto_Sans]"
                  />
                  <button
                    onClick={handleSearch}
                    disabled={searching}
                    className="cursor-pointer hover:opacity-70 disabled:opacity-50"
                  >
                    <Search className="w-[18px] h-[18px] text-[#6e6e6e]" />
                  </button>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-row gap-[12px]">
                {/* Policy filter */}
                <div className="relative">
                  <button
                    onClick={() => { setPolicyDropdownOpen(!policyDropdownOpen); setStatusDropdownOpen(false); }}
                    className="flex flex-row items-center justify-between gap-[8px] w-[230px] h-[45px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] cursor-pointer"
                  >
                    <div className="flex flex-row items-center gap-[8px]">
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Policy:</span>
                      <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{policyFilter}</span>
                    </div>
                    <ChevronDown className="w-[16px] h-[16px] text-[#212121]" />
                  </button>
                  {policyDropdownOpen && (
                    <div className="absolute top-[48px] left-0 w-[230px] bg-white border border-[#000000] rounded-[8px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] z-20">
                      {policyFilterOptions.map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setPolicyFilter(opt); setPolicyDropdownOpen(false); }}
                          className={`w-full text-left px-[16px] py-[10px] text-[14px] font-[Noto_Sans] hover:bg-[#f5f5f5] ${
                            policyFilter === opt ? 'text-[#005eb8] font-medium' : 'text-[#212121]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Status filter */}
                <div className="relative">
                  <button
                    onClick={() => { setStatusDropdownOpen(!statusDropdownOpen); setPolicyDropdownOpen(false); }}
                    className="flex flex-row items-center justify-between gap-[8px] w-[230px] h-[45px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] cursor-pointer"
                  >
                    <div className="flex flex-row items-center gap-[8px]">
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Status:</span>
                      <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{statusFilter}</span>
                    </div>
                    <ChevronDown className="w-[16px] h-[16px] text-[#212121]" />
                  </button>
                  {statusDropdownOpen && (
                    <div className="absolute top-[48px] left-0 w-[230px] bg-white border border-[#000000] rounded-[8px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] z-20">
                      {STATUS_OPTIONS.map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setStatusFilter(opt); setStatusDropdownOpen(false); }}
                          className={`w-full text-left px-[16px] py-[10px] text-[14px] font-[Noto_Sans] hover:bg-[#f5f5f5] ${
                            statusFilter === opt ? 'text-[#005eb8] font-medium' : 'text-[#212121]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Loading skeletons */}
            {loading && (
              <div className="flex flex-col gap-[16px]">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-[180px] bg-white rounded-[8px] animate-pulse shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]" />
                ))}
              </div>
            )}

            {/* Sections */}
            {!loading && (
              <div className="flex flex-col gap-[24px]">
                {sections.length === 0 && !error && (
                  <div className="flex flex-col items-center justify-center py-[64px] gap-[16px]">
                    <p className="text-[16px] text-[#6e6e6e] font-[Noto_Sans]">
                      {searchQuery ? 'No policies found for your search.' : 'No policies found.'}
                    </p>
                  </div>
                )}

                {sections.map(section => {
                  const isExpanded = expandedSections[section.key] ?? true;
                  return (
                    <div
                      key={section.key}
                      className="flex flex-col bg-white rounded-[8px] border-b border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden"
                    >
                      {/* Section header */}
                      <button
                        onClick={() => toggleSection(section.key)}
                        className={`flex flex-row items-center gap-[8px] w-full text-left cursor-pointer hover:bg-[#f9f9f9] transition-colors ${
                          isExpanded && section.items.length > 0 ? 'px-[24px] py-[24px]' : 'px-[24px] py-[16px]'
                        }`}
                      >
                        <div className="flex flex-row items-center gap-[8px] flex-1">
                          <ProductIcon product={section.product} />
                          <span className="text-[18px] font-medium leading-[27px] text-[#212121] font-[Noto_Sans]">
                            {section.label} ({section.items.length})
                          </span>
                        </div>
                        {isExpanded
                          ? <ChevronUp className="w-[24px] h-[24px] text-[#212121]" />
                          : <ChevronDown className="w-[24px] h-[24px] text-[#212121]" />}
                      </button>

                      {/* Expanded content */}
                      {isExpanded && (
                        <div className="flex flex-col gap-[24px] px-[24px] pb-[24px]">
                          {section.items.length === 0 ? (
                            <p className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">
                              You don&apos;t have any {section.label} policies with UOI. Explore plans{' '}
                              <span
                                onClick={() => navigate('/policies/buy')}
                                className="text-[#005eb8] underline cursor-pointer"
                              >
                                here
                              </span>
                              .
                            </p>
                          ) : (
                            section.items.map((item, idx) => (
                              <PolicyCard
                                key={item.PolicyNo || idx}
                                item={item}
                                onView={() => navigate(`/policy/${item.PolicyNo}`)}
                                onClaim={() => navigate('/claims')}
                              />
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Footer note */}
            <p className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">
              Unable to find a policy? Please contact us at{' '}
              <a href="mailto:help@uoi.com.sg" className="text-[#005eb8] underline">help@uoi.com.sg</a>.
            </p>
          </div>

          {/* Footer */}
          <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8]">
            <p className="text-[14px] leading-[21px] text-white font-[Noto_Sans]">
              Copyright &copy; 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
            </p>
            <p className="text-[14px] leading-[21px] text-right text-white font-[Noto_Sans]">All Rights Reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
