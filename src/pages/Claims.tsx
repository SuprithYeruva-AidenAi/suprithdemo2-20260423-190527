import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home, Shield, File, Settings, PanelLeft, HelpCircle, Bell, User,
  ChevronDown, ArrowUpDown, AlertCircle
} from 'lucide-react';
import { findIssuedPolicies, UOITimeoutError, UOIUnavailableError, UOIUpstreamError } from '../api/uoi';

const LOGO_SRC = "https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__";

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

type ClaimItem = {
  OrderId: string;
  ProductName?: string;
  ProductCode?: string;
  PolicyNo?: string;
  ClaimDescription?: string;
  Description?: string;
  ReferenceNo?: string;
  ClaimRefNo?: string;
  Status?: string;
  ClaimStatus?: string;
  DateSubmitted?: string;
  SubmittedDate?: string;
  CreatedDate?: string;
  [k: string]: unknown;
};

function extractClaims(res: Record<string, unknown>): ClaimItem[] {
  const candidates = [
    res?.['claims'],
    res?.['orders'],
    res?.['items'],
    res?.['data'],
    res?.['policies'],
    res?.['result'],
    res?.['Results'],
    res?.['records'],
  ];
  for (const c of candidates) {
    if (Array.isArray(c)) return c as ClaimItem[];
  }
  if (Array.isArray(res)) return res as ClaimItem[];
  return [];
}

function deriveProduct(item: ClaimItem): string {
  return String(item.ProductName ?? item.ProductCode ?? 'Policy');
}

function derivePolicyNo(item: ClaimItem): string {
  return String(item.PolicyNo ?? item.OrderId ?? '');
}

function deriveDescription(item: ClaimItem): string {
  return String(item.ClaimDescription ?? item.Description ?? item['claimDescription'] ?? '');
}

function deriveRefNo(item: ClaimItem): string {
  return String(item.ReferenceNo ?? item.ClaimRefNo ?? item['refNo'] ?? item.OrderId ?? '');
}

function deriveStatus(item: ClaimItem): string {
  const raw = String(item.Status ?? item.ClaimStatus ?? item['claimStatus'] ?? '').toLowerCase();
  if (raw.includes('submit')) return 'Submitted';
  if (raw.includes('draft')) return 'Draft';
  if (raw.includes('clos') || raw.includes('complet') || raw.includes('paid')) return 'Closed';
  return String(item.Status ?? item.ClaimStatus ?? 'Submitted');
}

function deriveDate(item: ClaimItem): string {
  return String(item.DateSubmitted ?? item.SubmittedDate ?? item.CreatedDate ?? item['dateSubmitted'] ?? '');
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'Submitted') {
    return (
      <span className="inline-flex items-center justify-center px-[8px] py-[2px] rounded-[12px] bg-[#d8ffe2] text-[#28a745] text-[12px] font-medium leading-[16.8px]">
        Submitted
      </span>
    );
  }
  if (status === 'Draft') {
    return (
      <span className="inline-flex items-center justify-center px-[8px] py-[2px] rounded-[12px] bg-[#f8f1da] text-[#ffb020] text-[12px] font-medium leading-[16.8px]">
        Draft
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center px-[8px] py-[2px] rounded-[12px] bg-[#f0f0f0] text-[#9e9e9e] text-[12px] font-medium leading-[16.8px]">
      {status || 'Closed'}
    </span>
  );
}

export default function Claims() {
  const navigate = useNavigate();

  // API state
  const [claimItems, setClaimItems] = useState<ClaimItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter state (client-side)
  const [policyFilter, setPolicyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Mount guard
  const mountedRef = useRef(false);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;

    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    findIssuedPolicies<Record<string, unknown>>(
      { hasOpenClaim: true, PageSize: 100 },
      ctrl.signal
    )
      .then((res) => {
        setClaimItems(extractClaims(res));
      })
      .catch((e) => {
        if (e?.name === 'AbortError') return;
        setError(classifyError(e));
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, []);

  const handleRetry = () => {
    mountedRef.current = false;
    setClaimItems([]);
    setError(null);
    setLoading(true);
    const ctrl = new AbortController();
    findIssuedPolicies<Record<string, unknown>>(
      { hasOpenClaim: true, PageSize: 100 },
      ctrl.signal
    )
      .then((res) => setClaimItems(extractClaims(res)))
      .catch((e) => { if (e?.name !== 'AbortError') setError(classifyError(e)); })
      .finally(() => { setLoading(false); mountedRef.current = true; });
  };

  // Derive filter options from data
  const productOptions = ['All', ...Array.from(new Set(claimItems.map(deriveProduct)))];
  const statusOptions = ['All', ...Array.from(new Set(claimItems.map(deriveStatus)))];

  // Client-side filtering
  const filteredItems = claimItems.filter(item => {
    if (policyFilter !== 'All' && deriveProduct(item) !== policyFilter) return false;
    if (statusFilter !== 'All' && deriveStatus(item) !== statusFilter) return false;
    return true;
  });

  // SCRUM-19 state machine: only one of loading/error/empty at a time
  const showLoading = loading;
  const showError = !loading && !!error;
  const showEmpty = !loading && !error && filteredItems.length === 0;
  const showData = !loading && !error && filteredItems.length > 0;

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      <div className="flex flex-row flex-1">
        {/* Sidebar */}
        <aside className="w-[240px] min-h-screen flex flex-col justify-between py-[24px] px-[16px] bg-[#ffffff] border-r border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] shrink-0">
          <div className="flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[10px]">
              <img src={LOGO_SRC} alt="UOI Logo" className="w-[100px] h-[51px] object-contain" />
            </div>
            <nav className="flex flex-col gap-[12px]">
              <button onClick={() => navigate('/dashboard')} className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer w-full text-left">
                <Home className="w-[24px] h-[24px] text-[#212121]" />
                <span className="text-[16px] leading-[24px] text-[#212121]">Dashboard</span>
              </button>
              <button onClick={() => navigate('/policies')} className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer w-full text-left">
                <Shield className="w-[24px] h-[24px] text-[#212121]" />
                <span className="text-[16px] leading-[24px] text-[#212121]">Policies</span>
              </button>
              <button className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] cursor-pointer w-full text-left" style={{ background: 'linear-gradient(to right, rgba(0,94,184,0.10) 1%, rgba(92,85,235,0.10) 100%)' }}>
                <File className="w-[24px] h-[24px] text-[#005eb8]" />
                <span className="text-[16px] font-medium leading-[24px] text-[#005eb8]">Claims</span>
              </button>
              <button onClick={() => navigate('/rewards')} className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer w-full text-left">
                <Settings className="w-[24px] h-[24px] text-[#212121]" />
                <span className="text-[16px] leading-[24px] text-[#212121]">Rewards</span>
              </button>
            </nav>
          </div>
          <div className="flex flex-row justify-end items-center gap-[12px]">
            <PanelLeft className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <header className="flex flex-row items-center justify-end py-[12px] px-[24px] bg-[#ffffff] border-b border-[#000000] h-[56px]">
            <div className="flex flex-row items-center gap-[20px]">
              <HelpCircle className="w-[24px] h-[24px] text-[#212121] cursor-pointer" onClick={() => navigate('/help')} />
              <Bell className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <div className="w-[1px] h-[32px] bg-[#000000]/[0.09] rounded-full" />
              <User className="w-[32px] h-[32px] text-[#b3d1ff] cursor-pointer" />
            </div>
          </header>

          <main
            className="flex-1 flex flex-col items-center py-[48px] px-[32px] gap-[28px] overflow-y-auto"
            style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
          >
            <div className="flex flex-col gap-[32px] w-full max-w-[980px]">
              {/* Breadcrumb */}
              <div className="flex flex-row items-center gap-[4px]">
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] cursor-pointer" onClick={() => navigate('/dashboard')}>Dashboard</span>
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] mx-[2px]">›</span>
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Claims</span>
              </div>

              {/* Title + Submit Claim */}
              <div className="flex flex-row items-center justify-between gap-[12px]">
                <span className="text-[32px] font-bold leading-[38.4px] text-[#212121]">Claims</span>
                <button
                  onClick={() => navigate('/claims/submit')}
                  className="flex flex-row items-center justify-center px-[16px] py-[12px] gap-[10px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Submit Claim</span>
                </button>
              </div>

              {/* Error banner — SCRUM-19: only shown when not loading */}
              {showError && (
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

              {/* Table card */}
              <div className="flex flex-col bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] overflow-hidden">
                {/* Filters */}
                <div className="flex flex-row items-center px-[24px] pt-[24px] pb-[8px] gap-[24px] bg-[#ffffff]">
                  <div className="flex flex-row items-center gap-[16px] flex-1 h-[48px]">
                    {/* Policy filter */}
                    <div className="relative w-[230px]">
                      <select
                        value={policyFilter}
                        onChange={e => setPolicyFilter(e.target.value)}
                        className="flex flex-row items-center justify-between px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer gap-[8px] w-full text-[14px] leading-[21px] text-[#212121] appearance-none outline-none"
                      >
                        {productOptions.map(opt => (
                          <option key={opt} value={opt}>{opt === 'All' ? 'Policy: All' : opt}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-[12px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[#212121] pointer-events-none" />
                    </div>
                    {/* Status filter */}
                    <div className="relative w-[230px]">
                      <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className="flex flex-row items-center justify-between px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer gap-[12px] h-[45px] w-full text-[14px] leading-[21px] text-[#212121] appearance-none outline-none"
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt}>{opt === 'All' ? 'Status: All' : opt}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-[12px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[#212121] pointer-events-none" />
                    </div>
                    <span
                      className="text-[14px] leading-[21px] text-[#8d8d8d] text-center cursor-pointer"
                      onClick={() => { setPolicyFilter('All'); setStatusFilter('All'); }}
                    >
                      Clear Filter
                    </span>
                  </div>
                </div>

                <div className="flex flex-col px-[16px] pb-[16px] gap-[24px] bg-[#ffffff] rounded-br-[8px] rounded-bl-[8px]">
                  <div className="flex flex-col">
                    {/* Table header */}
                    <div className="flex flex-row items-center px-[24px] py-[12px] gap-[24px] border-b border-[#000000]">
                      <div className="flex flex-row items-center gap-[10px] w-[150px]">
                        <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e]">Policy Product / Policy No.</span>
                      </div>
                      <div className="flex flex-row items-center gap-[10px] w-[250px]">
                        <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e]">Claim Description</span>
                      </div>
                      <div className="flex flex-row items-center gap-[10px] w-[98px]">
                        <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e]">Reference No.</span>
                      </div>
                      <div className="flex flex-row items-center gap-[10px] w-[80px]">
                        <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e]">Status</span>
                      </div>
                      <div className="flex flex-row items-center gap-[4px] h-[21px]">
                        <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e]">Date Submitted</span>
                        <ArrowUpDown className="w-[24px] h-[24px] text-[#6e6e6e]" />
                      </div>
                      <div className="flex flex-row items-center gap-[10px] flex-1">
                        <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e]">Action</span>
                      </div>
                    </div>

                    {/* Loading skeletons */}
                    {showLoading && (
                      <div className="flex flex-col gap-[0px]">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <div
                            key={i}
                            className={`flex flex-row items-center px-[24px] py-[12px] gap-[24px] animate-pulse ${i > 0 ? 'border-t border-[#000000]' : ''}`}
                          >
                            <div className="h-[20px] bg-[#e5e7eb] rounded w-[130px]" />
                            <div className="h-[20px] bg-[#e5e7eb] rounded w-[230px]" />
                            <div className="h-[20px] bg-[#e5e7eb] rounded w-[80px]" />
                            <div className="h-[20px] bg-[#e5e7eb] rounded w-[60px]" />
                            <div className="h-[20px] bg-[#e5e7eb] rounded w-[100px]" />
                            <div className="h-[20px] bg-[#e5e7eb] rounded w-[80px]" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Empty state — only when not loading and no error */}
                    {showEmpty && (
                      <div className="flex flex-col items-center justify-center py-[64px] gap-[16px]">
                        <p className="text-[16px] text-[#6e6e6e] font-[Noto_Sans]">No claims found.</p>
                        <button
                          onClick={() => navigate('/claims/submit')}
                          className="px-[24px] py-[12px] bg-[#005eb8] text-white rounded-[8px] text-[14px] font-medium cursor-pointer hover:opacity-90"
                        >
                          Submit a Claim
                        </button>
                      </div>
                    )}

                    {/* Data rows */}
                    {showData && filteredItems.map((item, i) => {
                      const status = deriveStatus(item);
                      const isDraft = status === 'Draft';
                      const editColor = isDraft ? '#0d6efd' : '#9e9e9e';
                      return (
                        <div
                          key={item.OrderId ?? i}
                          className={`flex flex-row items-center px-[24px] py-[12px] gap-[24px] cursor-pointer hover:bg-[#f9f9f9] transition-colors ${i > 0 ? 'border-t border-[#000000]' : ''}`}
                          onClick={() => navigate(`/claims/${item.OrderId}`)}
                        >
                          <div className="flex flex-col gap-[2px] w-[150px]">
                            <span className="text-[14px] leading-[21px] text-[#212121]">{deriveProduct(item)}</span>
                            <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">{derivePolicyNo(item)}</span>
                          </div>
                          <div className="flex flex-row items-center gap-[10px] w-[250px]">
                            <span className="text-[14px] leading-[21px] text-[#212121] line-clamp-2">{deriveDescription(item)}</span>
                          </div>
                          <div className="flex flex-row items-center gap-[10px] w-[98px]">
                            <span className="text-[14px] leading-[21px] text-[#212121]">{deriveRefNo(item)}</span>
                          </div>
                          <div className="flex flex-row items-center gap-[10px] w-[80px]">
                            <StatusBadge status={status} />
                          </div>
                          <div className="flex flex-row items-center gap-[4px] w-[119px] h-[21px]">
                            <span className="text-[14px] leading-[21px] text-[#212121]">{deriveDate(item)}</span>
                          </div>
                          <div
                            className="flex flex-row items-center gap-[16px] flex-1"
                            onClick={e => e.stopPropagation()}
                          >
                            <span
                              className="text-[14px] leading-[21px] text-center cursor-pointer"
                              style={{ color: editColor }}
                              onClick={() => navigate(`/claims/${item.OrderId}`)}
                            >
                              Edit
                            </span>
                            <span
                              className="text-[14px] leading-[21px] text-center text-[#0d6efd] cursor-pointer"
                              onClick={() => navigate(`/claims/${item.OrderId}`)}
                            >
                              View
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Record count */}
              {showData && (
                <span className="text-[14px] leading-[21px] text-center text-[#8d8d8d] w-full">
                  Showing {filteredItems.length} out of {claimItems.length} record(s)
                </span>
              )}
            </div>
          </main>
        </div>
      </div>

      <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8] w-full">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright &copy; 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="text-[14px] leading-[21px] text-right text-[#ffffff]">All Rights Reserved.</span>
      </footer>
    </div>
  );
}
