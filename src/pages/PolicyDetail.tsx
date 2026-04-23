import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  HelpCircle, Bell, User, ChevronDown, ChevronRight,
  LayoutDashboard, ShieldCheck, Download, Pencil
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import {
  fetchOrderData,
  downloadPolicyDocument,
  UOITimeoutError,
  UOIUnavailableError,
  UOIUpstreamError,
} from '../api/uoi';

const TABS = ['Policy Details', 'Contact Information', 'Document History', 'Payment History', 'Others'];

// ── UOI response shape (SCRUM-19 Appendix A) ─────────────────────────────
type PolicyCustomer = {
  CustomerName?: string;
  [k: string]: unknown;
};

type PolicyRisk = {
  [k: string]: unknown;
};

type PolicyLob = {
  PolicyRiskList?: PolicyRisk[];
  [k: string]: unknown;
};

type PolicyResponse = {
  PolicyNo?: string;
  ProductName?: string;
  ProductCode?: string;
  EffectiveDate?: string;
  ExpiryDate?: string;
  PolicyStatus?: number | string;
  PolicyStatus_CodeDesc?: string;
  PolicyCustomerList?: PolicyCustomer[];
  PolicyLobList?: PolicyLob[];
  AnnualPremium?: number | string;
  PlanCode?: string;
  [k: string]: unknown;
};

// ── helpers ───────────────────────────────────────────────────────────────
function str(v: unknown): string {
  if (v == null || v === '') return '\u2014';
  return String(v);
}

function deriveStatus(policy: PolicyResponse): { label: string; inForce: boolean } {
  const ps = policy.PolicyStatus;
  if (ps === 2 || ps === '2') return { label: 'In Force', inForce: true };
  const desc = policy.PolicyStatus_CodeDesc;
  if (desc) return { label: String(desc), inForce: false };
  if (ps != null && ps !== '') return { label: String(ps), inForce: false };
  return { label: '\u2014', inForce: false };
}

function classifyError(e: unknown): string {
  if (e instanceof UOITimeoutError)
    return 'The service timed out. Please try again.';
  if (e instanceof UOIUnavailableError)
    return 'The service is temporarily unavailable. Please try again shortly.';
  if (e instanceof UOIUpstreamError)
    return `Something went wrong (${(e as UOIUpstreamError).code}). Please try again.`;
  return 'Something went wrong. Please try again.';
}

// ── sub-components ────────────────────────────────────────────────────────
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

function DetailSkeleton() {
  return (
    <div className="flex flex-col rounded-[8px] border border-[#e5e7eb] overflow-hidden animate-pulse">
      <div className="h-[56px] bg-[#e5e7eb] border-b border-[#e5e7eb]" />
      <div className="flex flex-col gap-[16px] px-[24px] py-[24px] bg-white">
        {Array.from({ length: 2 }).map((_, r) => (
          <div key={r} className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
            {Array.from({ length: 6 }).map((_, c) => (
              <div key={c} className="flex flex-col gap-[6px]">
                <div className="h-[14px] bg-[#e5e7eb] rounded w-[80px]" />
                <div className="h-[20px] bg-[#e5e7eb] rounded w-[140px]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── main component ────────────────────────────────────────────────────────
export default function PolicyDetail() {
  const navigate = useNavigate();
  const { policyId } = useParams<{ policyId: string }>();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Policy Details');

  // API state
  const [policy, setPolicy] = useState<PolicyResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(false);

  // Contact info state (editable)
  const [contactNumber, setContactNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [mailingAddress, setMailingAddress] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    if (!policyId) {
      setLoading(false);
      return;
    }

    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    fetchOrderData<Record<string, unknown>>({ OrderId: policyId }, ctrl.signal)
      .then((res) => {
        // The response may be the policy object directly, or wrapped
        const raw = res as Record<string, unknown>;
        // Try common wrapper keys first
        const unwrapped: PolicyResponse =
          (raw?.['policy'] as PolicyResponse) ??
          (raw?.['order'] as PolicyResponse) ??
          (raw?.['data'] as PolicyResponse) ??
          (raw as PolicyResponse);
        setPolicy(unwrapped);
        // Pre-fill contact fields from response
        const customer = unwrapped?.PolicyCustomerList?.[0];
        if (customer) {
          setContactNumber(str(customer['MobileNo'] ?? customer['ContactNo'] ?? ''));
          setEmailAddress(str(customer['Email'] ?? customer['EmailAddress'] ?? ''));
          setMailingAddress(str(customer['Address'] ?? customer['MailingAddress'] ?? ''));
        }
      })
      .catch((e) => {
        if (e?.name === 'AbortError') return;
        setError(classifyError(e));
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [policyId]);

  const handleRetry = () => {
    mountedRef.current = false;
    setPolicy(null);
    setError(null);
    setLoading(true);
    const ctrl = new AbortController();
    fetchOrderData<Record<string, unknown>>({ OrderId: policyId }, ctrl.signal)
      .then((res) => {
        const raw = res as Record<string, unknown>;
        const unwrapped: PolicyResponse =
          (raw?.['policy'] as PolicyResponse) ??
          (raw?.['order'] as PolicyResponse) ??
          (raw?.['data'] as PolicyResponse) ??
          (raw as PolicyResponse);
        setPolicy(unwrapped);
        const customer = unwrapped?.PolicyCustomerList?.[0];
        if (customer) {
          setContactNumber(str(customer['MobileNo'] ?? customer['ContactNo'] ?? ''));
          setEmailAddress(str(customer['Email'] ?? customer['EmailAddress'] ?? ''));
          setMailingAddress(str(customer['Address'] ?? customer['MailingAddress'] ?? ''));
        }
      })
      .catch((e) => { if (e?.name !== 'AbortError') setError(classifyError(e)); })
      .finally(() => { setLoading(false); mountedRef.current = true; });
  };

  const handleSaveChanges = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Derived display values
  const policyNo = str(policy?.PolicyNo);
  const productName = str(policy?.ProductName);
  const effectiveDate = str(policy?.EffectiveDate);
  const expiryDate = str(policy?.ExpiryDate);
  const annualPremium = policy?.AnnualPremium != null ? `$${policy.AnnualPremium}` : '\u2014';
  const planCode = str(policy?.PlanCode);
  const productCode = str(policy?.ProductCode);
  const customerName = str(policy?.PolicyCustomerList?.[0]?.CustomerName);
  const coveragePeriod =
    effectiveDate !== '\u2014' && expiryDate !== '\u2014'
      ? `${effectiveDate} - ${expiryDate}`
      : effectiveDate !== '\u2014'
      ? effectiveDate
      : '\u2014';
  const { label: statusLabel, inForce } = policy ? deriveStatus(policy) : { label: '\u2014', inForce: false };

  // Risk data from PolicyLobList[0].PolicyRiskList[0]
  const riskData: Record<string, unknown> =
    (policy?.PolicyLobList?.[0]?.PolicyRiskList?.[0] as Record<string, unknown>) ?? {};

  const breadcrumbLabel =
    policy
      ? `${productName !== '\u2014' ? productName : 'Policy'} - ${policyNo}`
      : policyId ?? 'Policy';

  const downloadUrl = downloadPolicyDocument(policy?.PolicyNo || policyId || '');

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
        <main className="flex-1 overflow-y-auto">
          {/* Top section */}
          <div className="flex flex-col items-center px-[32px] pt-[48px] pb-[0px] gap-[28px]" style={mainBg}>
            <div className="w-full max-w-[980px] flex flex-col gap-[32px]">

              {/* Breadcrumbs */}
              <div className="flex flex-row items-center gap-[4px]">
                <button onClick={() => navigate('/dashboard')} className="flex flex-row items-center gap-[4px] cursor-pointer hover:opacity-70">
                  <LayoutDashboard className="w-[14px] h-[14px] text-[#6e6e6e]" />
                  <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Dashboard</span>
                </button>
                <ChevronRight className="w-[10px] h-[10px] text-[#6e6e6e]" />
                <button onClick={() => navigate('/policies')} className="cursor-pointer hover:opacity-70">
                  <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Policies</span>
                </button>
                <ChevronRight className="w-[10px] h-[10px] text-[#6e6e6e]" />
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">
                  {loading ? 'Loading...' : breadcrumbLabel}
                </span>
              </div>

              {/* Error banner */}
              {error && (
                <div className="flex flex-row items-center justify-between gap-[12px] px-[16px] py-[12px] bg-[#fff3cd] border border-[#ffc107] rounded-[8px]">
                  <span className="text-[14px] text-[#856404] font-[Noto_Sans]">{error}</span>
                  <button
                    onClick={handleRetry}
                    className="text-[14px] font-medium text-[#005eb8] underline cursor-pointer hover:opacity-80 shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Empty state */}
              {!loading && !error && !policy && (
                <div className="flex flex-col items-center justify-center py-[64px] gap-[16px]">
                  <p className="text-[16px] text-[#6e6e6e] font-[Noto_Sans]">Policy not found.</p>
                  <button
                    onClick={() => navigate('/policies')}
                    className="px-[24px] py-[12px] bg-[#005eb8] text-white rounded-[8px] text-[14px] font-medium cursor-pointer hover:opacity-90"
                  >
                    Back to Policies
                  </button>
                </div>
              )}

              {/* Title row — skeleton while loading */}
              {loading ? (
                <div className="flex flex-row items-start gap-[24px] animate-pulse">
                  <div className="flex flex-col gap-[12px] flex-1">
                    <div className="h-[38px] bg-[#e5e7eb] rounded w-[320px]" />
                    <div className="h-[24px] bg-[#e5e7eb] rounded w-[200px]" />
                  </div>
                  <div className="flex flex-row gap-[12px] shrink-0">
                    <div className="h-[48px] w-[180px] bg-[#e5e7eb] rounded-[8px]" />
                    <div className="h-[48px] w-[140px] bg-[#e5e7eb] rounded-[8px]" />
                  </div>
                </div>
              ) : policy ? (
                <div className="flex flex-row items-start gap-[24px]">
                  <div className="flex flex-col gap-[12px] flex-1">
                    <div className="flex flex-row items-center gap-[12px]">
                      <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121] font-[Noto_Sans]">
                        {productName}
                      </h1>
                      <div
                        className={`flex flex-row items-center gap-[4px] px-[8px] py-[2px] rounded-[12px] ${
                          inForce ? 'bg-[#d8ffe2]' : 'bg-[#f5f5f5]'
                        }`}
                      >
                        {inForce && <ShieldCheck className="w-[14px] h-[14px] text-[#1e7e34]" />}
                        <span
                          className={`text-[12px] font-medium font-[Noto_Sans] ${
                            inForce ? 'text-[#1e7e34]' : 'text-[#6e6e6e]'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-[8px]">
                      <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Policy No:</span>
                      <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{policyNo}</span>
                    </div>
                  </div>
                  <div className="flex flex-row items-center gap-[12px] shrink-0">
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-row items-center justify-center gap-[8px] px-[12px] py-[12px] bg-white rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <Download className="w-[24px] h-[24px] text-[#005eb8]" />
                      <span className="text-[16px] font-medium leading-[24px] text-[#005eb8] font-[Noto_Sans]">Download Policy</span>
                    </a>
                    <button
                      onClick={() => navigate('/claims')}
                      className="flex items-center justify-center px-[12px] py-[12px] gap-[10px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Submit Claim</span>
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Tabs */}
              {(loading || policy) && (
                <div className="flex flex-row items-center border-b border-[#e0e0e0]">
                  {TABS.map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex flex-col items-center px-[12px] py-[12px] gap-[4px] cursor-pointer transition-colors relative ${
                        activeTab === tab ? 'text-[#005eb8]' : 'text-[#212121] hover:text-[#005eb8]'
                      }`}
                    >
                      <span
                        className={`text-[14px] leading-[21px] font-[Noto_Sans] ${
                          activeTab === tab ? 'font-medium text-[#005eb8]' : 'text-[#212121]'
                        }`}
                      >
                        {tab}
                      </span>
                      {activeTab === tab && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#005eb8] rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Content area */}
          <div className="flex flex-col items-center px-[32px] pt-[32px] pb-[64px] gap-[28px]" style={mainBg}>
            <div className="w-full max-w-[980px] flex flex-col gap-[28px]">

              {/* Save success toast */}
              {saveSuccess && (
                <div className="flex flex-row items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
                  <div className="w-[16px] h-[16px] rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                  <p className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Changes saved successfully.</p>
                </div>
              )}

              {/* Loading skeleton for tab content */}
              {loading && <DetailSkeleton />}

              {/* ── Policy Details Tab ── */}
              {!loading && policy && activeTab === 'Policy Details' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-row items-center px-[24px] py-[16px] gap-[24px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Policy Details</span>
                  </div>
                  <div className="flex flex-col gap-[24px] px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    {/* Row 1 — core policy fields */}
                    <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Insured Person(s)</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{customerName}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Coverage Period</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{coveragePeriod}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Premium Amount</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{annualPremium}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Effective Date</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{effectiveDate}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Expiry Date</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{expiryDate}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Payment Method</span>
                        <div className="flex flex-row items-center gap-[8px]">
                          <MastercardIcon />
                          <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                            {str(policy['CardLast4'] ?? policy['PaymentMethod'])}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Row 2 — product / plan fields */}
                    <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Product Name</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{productName}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Product Code</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{productCode}</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Plan Code</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{planCode}</span>
                      </div>
                      {/* Risk fields from PolicyLobList[0].PolicyRiskList[0] */}
                      {Object.keys(riskData).slice(0, 3).map((key) => (
                        <div key={key} className="flex flex-col gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">{key}</span>
                          <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{str(riskData[key])}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ── Contact Information Tab ── */}
              {!loading && policy && activeTab === 'Contact Information' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-col gap-[12px] px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Contact Information</span>
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">All policy documents will be sent to the contact information tied to this specific policy.</span>
                  </div>
                  <div className="flex flex-col gap-[24px] px-[24px] py-[24px] bg-white">
                    <div className="flex flex-row items-center gap-[24px]">
                      <div className="flex flex-col gap-[12px] flex-1">
                        <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Contact Number</span>
                        <div className="flex flex-row items-center px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000]">
                          <input
                            type="text"
                            value={contactNumber}
                            onChange={e => setContactNumber(e.target.value)}
                            className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none font-[Noto_Sans]"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-[12px] flex-1">
                        <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Email Address</span>
                        <div className="flex flex-row items-center px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000]">
                          <input
                            type="text"
                            value={emailAddress}
                            onChange={e => setEmailAddress(e.target.value)}
                            className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none font-[Noto_Sans]"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                      <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Mailing Address</span>
                      <div className="flex flex-row items-center px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000]">
                        <input
                          type="text"
                          value={mailingAddress}
                          onChange={e => setMailingAddress(e.target.value)}
                          className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none font-[Noto_Sans]"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#f9f9f9] border-t border-[#000000] rounded-bl-[8px] rounded-br-[8px]">
                    <span className="text-[12px] font-medium leading-[16.8px] text-[#8d8d8d] font-[Noto_Sans]">Changes apply to this policy immediately.</span>
                    <button
                      onClick={handleSaveChanges}
                      className="flex items-center justify-center px-[16px] py-[8px] gap-[10px] bg-[#f5f5f5] rounded-[8px] border border-[#000000] cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <span className="text-[14px] font-medium leading-[21px] text-[#9e9e9e] font-[Noto_Sans]">Save Changes</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ── Document History Tab ── */}
              {!loading && policy && activeTab === 'Document History' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-row items-center px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Document History</span>
                  </div>
                  <div className="flex flex-col px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    <div className="flex flex-col">
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-[#f9f9f9] rounded-tl-[8px] rounded-tr-[8px] border-t border-r border-l border-[#000000]">
                        <div className="flex-1"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Doc Name</span></div>
                        <div className="flex-1"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Doc Date</span></div>
                        <div className="w-[120px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Actions</span></div>
                      </div>
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white border-t border-r border-l border-[#000000]">
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Renewal Notice 1</span></div>
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">20 Jan 2026</span></div>
                        <div className="w-[120px] flex flex-row items-center gap-[10px]">
                          <button className="cursor-pointer hover:opacity-70"><Pencil className="w-[20px] h-[20px] text-[#212121]" /></button>
                          <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:opacity-70">
                            <Download className="w-[20px] h-[20px] text-[#212121]" />
                          </a>
                        </div>
                      </div>
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white rounded-bl-[8px] rounded-br-[8px] border border-[#000000]">
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Renewal Notice 2</span></div>
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">20 Jan 2026</span></div>
                        <div className="w-[120px] flex flex-row items-center gap-[10px]">
                          <button className="cursor-pointer hover:opacity-70"><Pencil className="w-[20px] h-[20px] text-[#212121]" /></button>
                          <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:opacity-70">
                            <Download className="w-[20px] h-[20px] text-[#212121]" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Payment History Tab ── */}
              {!loading && policy && activeTab === 'Payment History' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-row items-center px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Payment History</span>
                  </div>
                  <div className="flex flex-col px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    <div className="flex flex-col">
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-[#f9f9f9] rounded-tl-[8px] rounded-tr-[8px] border-t border-r border-l border-[#000000]">
                        <div className="w-[180px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Transaction Date</span></div>
                        <div className="w-[160px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Transaction Type</span></div>
                        <div className="w-[170px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Payment Method</span></div>
                        <div className="flex-1"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Amount</span></div>
                        <div className="flex-1"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Status</span></div>
                      </div>
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white border-t border-r border-l border-[#000000]">
                        <div className="w-[180px]"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{policyNo}</span></div>
                        <div className="w-[160px]"><span className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">AXS Bill Collection</span></div>
                        <div className="w-[170px] flex flex-row items-center gap-[8px]">
                          <MastercardIcon />
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{str(policy['CardLast4'] ?? '****')}</span>
                        </div>
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{annualPremium}</span></div>
                        <div className="flex-1">
                          <span className="text-[12px] font-medium px-[8px] py-[4px] rounded-full bg-[#d8ffe2] text-[#1e7e34] font-[Noto_Sans]">Successful</span>
                        </div>
                      </div>
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white rounded-bl-[8px] rounded-br-[8px] border border-[#000000]">
                        <div className="w-[180px]"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{policyNo}</span></div>
                        <div className="w-[160px]"><span className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">AXS Bill Collection</span></div>
                        <div className="w-[170px] flex flex-row items-center gap-[8px]">
                          <MastercardIcon />
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{str(policy['CardLast4'] ?? '****')}</span>
                        </div>
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{annualPremium}</span></div>
                        <div className="flex-1">
                          <span className="text-[12px] font-medium px-[8px] py-[4px] rounded-full bg-[#fce8e6] text-[#c62828] font-[Noto_Sans]">Unsuccessful</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Others Tab ── */}
              {!loading && policy && activeTab === 'Others' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-col gap-[12px] px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Others</span>
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">If this policy is purchased via an agent, please contact agent-in-charge for any updates or changes to policy.</span>
                  </div>
                  <div className="flex flex-col px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Agent-in-Charge (Agent ID)</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                          {str(policy['AgentName'] ?? policy['AgentId'])}
                        </span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Mobile Number</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                          {str(policy['AgentMobile'] ?? policy['AgentPhone'])}
                        </span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Email Address</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                          {str(policy['AgentEmail'])}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom note */}
              {(loading || policy) && (
                <p className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                  For any amendments to your policy, please contact{' '}
                  <a href="mailto:help@uoi.com.sg" className="text-[#005eb8] underline">help@uoi.com.sg</a>.
                </p>
              )}
            </div>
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
