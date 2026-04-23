import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DashboardService } from '../services/dashboardService';
import { UOITimeoutError, UOIUnavailableError, UOIUpstreamError } from '../api/uoi';
import Sidebar from '../components/Sidebar';

const PRODUCT_NAMES: Record<string, string> = {
  TR01: 'Travel',
  HM01: 'Home',
  MO01: 'Motor',
  PA01: 'Helper',
};

// SCRUM-19 Appendix A: PascalCase UOI field helpers
function deriveOrderId(r: Record<string, unknown>): string {
  const val = r['OrderId'];
  if (val != null && val !== '') return String(val);
  return '';
}

function derivePolicyNo(r: Record<string, unknown>): string {
  const val = r['PolicyNo'] ?? r['OrderId'];
  if (val == null || val === '') return '\u2014';
  return String(val);
}

function deriveProductName(r: Record<string, unknown>): string {
  const val = r['ProductName'];
  if (val == null || val === '') return '\u2014';
  return String(val);
}

function derivePolicyStatus(r: Record<string, unknown>): string | undefined {
  const ps = r['PolicyStatus'];
  // Per SCRUM-19 Appendix A: PolicyStatus === 2 → "In Force"
  if (ps === 2 || ps === '2') return 'In Force';
  if (ps != null && ps !== '') return String(ps);
  return undefined;
}

type PolicyRow = {
  orderId: string;
  policyNo: string;
  productName: string;
  status: string | undefined;
  effectiveDate: string;
  expiryDate: string;
};

export default function ProductList() {
  const { productCode = '' } = useParams<{ productCode: string }>();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [items, setItems] = useState<PolicyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = (signal?: AbortSignal) => {
    if (!productCode) return;
    setLoading(true);
    setError(null);
    DashboardService.listByProduct(productCode, signal)
      .then((data: unknown) => {
        const raw = data as Record<string, unknown>;
        const rows: Array<Record<string, unknown>> = Array.isArray(data)
          ? (data as Array<Record<string, unknown>>)
          : Array.isArray(raw?.['items'])
          ? (raw['items'] as Array<Record<string, unknown>>)
          : Array.isArray(raw?.['orders'])
          ? (raw['orders'] as Array<Record<string, unknown>>)
          : [];

        setItems(
          rows.map((r) => ({
            orderId: deriveOrderId(r),
            policyNo: derivePolicyNo(r),
            productName: deriveProductName(r),
            status: derivePolicyStatus(r),
            effectiveDate: r['EffectiveDate'] != null ? String(r['EffectiveDate']) : '',
            expiryDate: r['ExpiryDate'] != null ? String(r['ExpiryDate']) : '',
          }))
        );
      })
      .catch((e) => {
        if (e?.name === 'AbortError') return;
        if (e instanceof UOITimeoutError)
          setError('The service timed out. Please try again.');
        else if (e instanceof UOIUnavailableError)
          setError('The service is temporarily unavailable. Please try again shortly.');
        else if (e instanceof UOIUpstreamError)
          setError('Something went wrong. Please try again.');
        else setError('Something went wrong. Please try again.');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const ctrl = new AbortController();
    loadData(ctrl.signal);
    return () => ctrl.abort();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productCode]);

  const productName = PRODUCT_NAMES[productCode] ?? productCode;

  return (
    <div className="h-screen w-full flex flex-row overflow-hidden font-[Noto_Sans]">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="flex flex-row items-center px-[24px] py-[16px] gap-[16px] bg-white border-b border-[#000000] shrink-0">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex flex-row items-center gap-[4px] cursor-pointer hover:opacity-70"
          >
            <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Back</span>
          </button>
          <h1 className="text-[20px] font-bold leading-[24px] text-[#212121]">
            {productName} Policies
          </h1>
        </header>

        {/* Content */}
        <main
          className="flex-1 overflow-y-auto px-[32px] py-[32px]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
          }}
        >
          <div className="max-w-[980px] mx-auto flex flex-col gap-[16px]">
            {/* Error */}
            {error && (
              <div className="flex flex-row items-center justify-between gap-[12px] px-[16px] py-[12px] bg-[#fff3cd] border border-[#ffc107] rounded-[8px]">
                <span className="text-[14px] text-[#856404]">{error}</span>
                <button
                  onClick={() => loadData()}
                  className="text-[14px] font-medium text-[#005eb8] underline cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Loading skeletons */}
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[72px] bg-white rounded-[12px] animate-pulse shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]"
                />
              ))}

            {/* Empty state */}
            {!loading && !error && items.length === 0 && (
              <div className="flex flex-col items-center justify-center py-[64px] gap-[16px]">
                <p className="text-[16px] text-[#6e6e6e]">No {productName} policies found.</p>
                <button
                  onClick={() => navigate('/policies')}
                  className="px-[24px] py-[12px] bg-[#005eb8] text-white rounded-[8px] text-[14px] font-medium cursor-pointer hover:opacity-90"
                >
                  Buy a Policy
                </button>
              </div>
            )}

            {/* Items — keyed and navigated by OrderId per SCRUM-19 */}
            {!loading &&
              items.map((item, idx) => (
                <button
                  key={item.orderId || idx}
                  onClick={() => navigate(`/policy/${item.orderId}`)}
                  className="flex flex-row items-center px-[16px] py-[16px] gap-[4px] bg-white rounded-[12px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] w-full text-left cursor-pointer hover:bg-[#f9f9f9] transition-colors"
                >
                  <div className="flex flex-col gap-[4px] flex-1">
                    <div className="flex flex-row items-center gap-[8px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121]">
                        {item.productName}
                      </span>
                      {item.status && (
                        <span
                          className={`text-[12px] font-medium px-[8px] py-[2px] rounded-full ${
                            item.status.toLowerCase().includes('force')
                              ? 'bg-[#e6f4ea] text-[#1e7e34]'
                              : item.status.toLowerCase().includes('expired')
                              ? 'bg-[#fce8e6] text-[#c62828]'
                              : item.status.toLowerCase().includes('renewal')
                              ? 'bg-[#fff3e0] text-[#e65100]'
                              : 'bg-[#f5f5f5] text-[#6e6e6e]'
                          }`}
                        >
                          {item.status}
                        </span>
                      )}
                    </div>
                    <span className="text-[14px] leading-[21px] text-[#6e6e6e]">
                      Policy No: {item.policyNo}
                    </span>
                    {(item.effectiveDate || item.expiryDate) && (
                      <span className="text-[13px] leading-[19px] text-[#8d8d8d]">
                        {item.effectiveDate && item.expiryDate
                          ? `${item.effectiveDate} – ${item.expiryDate}`
                          : item.effectiveDate || item.expiryDate}
                      </span>
                    )}
                  </div>
                  <ChevronRight className="w-[16px] h-[16px] text-[#212121] shrink-0" />
                </button>
              ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8] shrink-0">
          <p className="text-[14px] leading-[21px] text-white">
            Copyright &copy; 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
          </p>
          <p className="text-[14px] leading-[21px] text-right text-white">All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}
