import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HelpCircle,
  Bell,
  User,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Car,
  Home,
  ChevronLeft,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import {
  DashboardService,
  type DashboardModel,
  type DashboardCard,
  type DashboardItem,
} from '../services/dashboardService';
import { UOITimeoutError, UOIUnavailableError, UOIUpstreamError } from '../api/uoi';

const BANNER_IMG =
  'https://s3-alpha-sig.figma.com/img/b174/518e/b937b0d57f4c2d0945d9af6744ea37cb?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=IgUA6SYvFf2bjGgsXM9J5LdtV64i7P4flXUmwMMHKPU2p-1U2k5xNVoMDLJGb36~0R9fhLA3-R4J8Oa6ZcLqag1QpNk-HKKxxuU-CGLDPXJ2bCTGjAYI75AgmPGXwCbFnru0pQrP17-RGZWVmZztqjrrj0iyzMaGAQi~e3rOYgP~wEvKIk~GREpl6aAlwcSxDSPWAwZ2HudtFnl80kbsFHUXAwYD7eLzdB1NQekU82kBZTpg1MxSE~pEY11CYUeEZ84SO-hyRPP68HVlYDyWBWmAFvksSIFj7q4WsTeptzmtxQeWEv2o2YTErSwcjm4BaJC1BmcmX7hfIVbtkZtFbw__';

const REWARD_CARDS = [
  {
    img: 'https://s3-alpha-sig.figma.com/img/3ccc/e6dc/76312628f87fe4b2face85c5785f97c9?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GhaZPejTzke73Bac0TcIa9Ka8QfE1svJkJKAmX9vBmxuxClyX5GI605d2rWLR02X70oJAWg~aalQBukfGG7TAupVf84tGtC8uA3mFFdtu~CpDDoZ5Mds6AJuHjxSvF-aAU2s7q9cTSrC7J-hZ9Lud0ik~M9Kpl7AGE1nll7LSB0tXKhuyDrgHoQ0POfuhs766Iv7Bf6dFmdIQXNB0fDua5xyOuI7jUYQu3LyrFBt8--0QBFEi9TMQpLiszMlxmo2MYx7TnEVa7aAalfEuO81Uc9UoOQDZuS3jxs1umlWslzCFI32G7Z5NDCj5UhTMnQSRhIxjPOtQ9S6PftVMJW03g__',
    logo: 'https://s3-alpha-sig.figma.com/img/86bf/5a50/b8f3a3749921a7a5868d0591a840460d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=roDYZCuP6L95dqOCJWUcchZ3j2HP8gd~x9MbTBJCHBULbSAd3GRACaGNZVY5f2SBbAQ5~gPFsFBMqRfz~Wmpxl7Zza0ZpLgIX5D-zdEe1BVX7EPzQXCMs26Afyrz1A-k0-TDwjDGZZsfftsUINAIE~iOkoXjGMtgScU6xOOTHNW~JL6Ip4AgOGfElYKGOeHY--5sMXi6qw~KPrMS8JG~FYUqwiIZlSpEeul~A~FGVIiHHqBOi~ZO-i0OUtklAkZsjLb3iBV~NtHCeWGa6G4zy2x6cPzDyTRqHozLZSh05vQYxseV-o361MFESUfScUeQMPNGr5tIyjDkLY-BvqOaSA__',
    title: '10% off KITH by Casa Products',
    desc: 'Enter promo code UOIKITH10 at checkout on www.kith.sg to enjoy the offer.',
    btn: 'Shop Now',
  },
  {
    img: 'https://s3-alpha-sig.figma.com/img/85ca/0b3b/5576e86be97d861823edf673af1c11f8?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=a6Q-4PS8zNmSpAlOSoIJckd-Mt0qPamBFfQwVawVB17k1R2k9ZcuGq~PaW-ZT2ay39Qh8WjdKmxuuBYNPbv5lOgShBkXaAcv3ruXC9eMwKH9PX9v3fCc5~zoDXLOYJqxtDA5bhwtsvSPYkBzux3Zfy~SMuQp2xHuTup6mt6YBAU1v0fsvO~oTQz0m4ZSCJauehADpfMW1t~SGV9iRdMU9FyYMBzG6FSD0sQwyGelAAtRYF036ATKHMGRAGK-pCF1cZ51tzAsQ8QNn6bRnPHXXqc1inCVU4sS6iajgHw0dF1~ZtExq32bAJ-BvfBu3EMwZhHmbuih0NRGLGfmCXciyw__',
    logo: 'https://s3-alpha-sig.figma.com/img/0a97/bee0/ba771711c17f9b573620e9c39ee75371?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=AaIqBKwZJBxD-AYIr1D7d-Z-tU9A4QIBUyszzsTsVZizP~YcsLXaaYNg7RPa9KLFNbjlb6o1dlvRj4xnQvG8VIKpThOeQx1BpwcAA6dnnXi0Fy82kW4OkQPf4vdo8UU01vpg50tFd85zpcPGfYitrrXI7qRctA0f0cGceOhaYnBVVrLP2ALIEMUQ8otnv7v6hkXG7O~wtmP982yugkwlmjf0eSf155azufB4AmbUPrl8q1Jd6XRkHBCXFNmg03L7jtWSwFvpFl4gk2rNCoyQHU50~aWwtJmn0WqoGC-SyEjL6AMcU6FbN-OGFnwCFjfeKR76n2hGjcKMRC2-r0phng__',
    title: '10% off Cat & the Fiddle Cakes',
    desc: 'Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle to enjoy the offer.',
    btn: 'Shop Now',
  },
  {
    img: 'https://s3-alpha-sig.figma.com/img/8287/f018/93dadb02e8922d16e90a39a645f04366?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FvBJcOyMPYJHiTC4X9l8Vkx13O3GdrJe7wpaabFamd~EcJzIoVR3jvqG2QnO98WXacHJpRnCEAR9wgS5aRkeBPplVEFH9F6t2AS56pHoZxV498Os0MDS0UrLQaG-4rGLR7p2LOOQ4EEXMvv09A6st8XqSQMUGZSuV1J8vH27mPhK6-udbegy~TWKGmOZ7VDiVZgGVt9isDg7u5LTihrUGxbcKtABoSkFE0CaO36TjvHaRRwbgMesxCzovYOA~~utbTHg1RZiBZqTUFxDDUgxybvkMNkYLCoH9~uQGrAS~8fPPx-ljm8iDmFwEdLR-L0rzG-u-lR9g0HBGraZdeAajA__',
    logo: 'https://s3-alpha-sig.figma.com/img/3aa6/8189/82dafd597dffb5e00a3a6d89d162beec?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=TOw1O9cQBy-MGUjIPJVPwkDsmgJIL4PN5crLB9WM5I73zJiYN1UpUItZE1A6iz9GEBi-E6tJjUDsrH4nAjaRlDbhKLQ7lENfpvExbfAW6nlRTMUyJscu5BqxVgmO1bSq1xhwnJqwxKZSWwKspmbPRjudGhOnEL3qq4YTvu9CygBP~P8nUDXRTFj2a0LBGNoig~VmfFFxZzTVpkgAP0SqKBi4cI-fKJQOspOmYGSqozxVqXI66MvEFy4~dbIoCUOV68OvGqYh4yoploGPlWvii7by00kY6JHa3c~PaAWEMihmm2S9InzyDdfq7y0~-zJqdGjbe-qW-Iq6-kRMEg__',
    title: '$5 Credit Reward for HEYMAX New User Sign Up ',
    desc: 'Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.',
    btn: 'Sign Up',
  },
];

function StatusBadge({ covered, label }: { covered: boolean; label?: string }) {
  if (covered) {
    return (
      <div className="flex flex-row items-center gap-[4px] px-[8px] py-[4px] bg-[#e6f4ea] rounded-[24px]">
        <ShieldCheck className="w-[14px] h-[14px] text-[#1e7e34]" />
        <span className="text-[12px] font-medium leading-[16.8px] text-[#1e7e34] font-[Noto_Sans]">
          COVERED
        </span>
      </div>
    );
  }
  return (
    <div className="flex flex-row items-center gap-[4px] px-[8px] py-[4px] bg-[#f5f5f5] rounded-[24px]">
      <span className="text-[12px] font-medium leading-[16.8px] text-[#8d8d8d] font-[Noto_Sans]">
        {label ?? 'NOT COVERED'}
      </span>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="flex flex-col rounded-[8px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] animate-pulse">
      <div className="h-[59px] bg-[#e5e7eb] border-b border-[#e5e7eb]" />
      <div className="flex-1 bg-white p-[16px] flex flex-col gap-[12px]">
        <div className="h-[48px] bg-[#e5e7eb] rounded-[8px]" />
        <div className="h-[73px] bg-[#e5e7eb] rounded-[12px]" />
      </div>
    </div>
  );
}

function ProductIcon({ code }: { code: string }) {
  if (code === 'MO01') return <Car className="w-[24px] h-[24px] text-[#212121]" />;
  if (code === 'HM01') return <Home className="w-[24px] h-[24px] text-[#212121]" />;
  if (code === 'PA01') return <User className="w-[24px] h-[24px] text-[#212121]" />;
  return (
    <svg className="w-[24px] h-[24px] text-[#212121]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
    </svg>
  );
}

// ── SCRUM-19 Appendix A field helpers ─────────────────────────────────────
// Read PascalCase UOI fields from item.raw; fall back to '—' (em-dash) if missing.
function rawPolicyNo(raw: Record<string, unknown>): string {
  const val = raw['PolicyNo'] ?? raw['OrderId'];
  if (val == null || val === '') return '\u2014';
  return String(val);
}

function rawProductName(raw: Record<string, unknown>): string {
  const val = raw['ProductName'];
  if (val == null || val === '') return '\u2014';
  return String(val);
}

function rawPolicyStatus(raw: Record<string, unknown>): string | undefined {
  const ps = raw['PolicyStatus'];
  // Per SCRUM-19 Appendix A: PolicyStatus === 2 → "In Force"
  if (ps === 2 || ps === '2') return 'In Force';
  if (ps != null && ps !== '') return String(ps);
  return undefined;
}

export default function DashboardHome() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [model, setModel] = useState<DashboardModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.getSummary(ctrl.signal)
      .then((m) => setModel(m))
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
    return () => ctrl.abort();
  }, []);

  const handleRefresh = () => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    DashboardService.refreshSummary(ctrl.signal)
      .then(setModel)
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false));
  };

  const staticProducts = [
    { code: 'TR01', name: 'Travel' },
    { code: 'HM01', name: 'Home' },
    { code: 'MO01', name: 'Motor' },
    { code: 'PA01', name: 'Helper' },
  ];

  const coverageCards: DashboardCard[] = model
    ? model.cards
    : staticProducts.map((p) => ({
        productCode: p.code,
        productName: p.name,
        totalPolicies: 0,
        hasCoverage: false,
        errorMessage: null,
        recentItems: [],
      }));

  const extraCards = [
    {
      code: 'HOSP',
      name: 'Hospitalisation Protection',
      desc: 'Cover day-to-day expenses when hospitalised from $X/year. Get quote here.',
    },
    {
      code: 'PA',
      name: 'Personal Accident',
      desc: 'Get medical coverage for accidents from $X/year with your pre-filled details. Get quote here.',
    },
  ];

  const greeting = model ? `${model.greeting}, Chris 👋` : 'Good evening, Chris 👋';

  return (
    <div className="h-screen w-full flex flex-row overflow-hidden font-[Noto_Sans]">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="flex flex-row items-center px-[24px] py-[12px] gap-[447px] bg-white border-b border-[#000000] shrink-0">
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
              <ChevronLeft className="w-[16px] h-[16px] text-[#212121] rotate-[-90deg]" />
            </div>
          </div>
        </header>

        {/* Scrollable main */}
        <main
          className="flex-1 overflow-y-auto"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
          }}
        >
          <div className="max-w-[980px] mx-auto px-[32px] pt-[48px] pb-[100px] flex flex-col gap-[28px]">

            {/* Error banner */}
            {error && (
              <div className="flex flex-row items-center justify-between gap-[12px] px-[16px] py-[12px] bg-[#fff3cd] border border-[#ffc107] rounded-[8px]">
                <span className="text-[14px] text-[#856404] font-[Noto_Sans]">{error}</span>
                <button
                  onClick={handleRefresh}
                  className="text-[14px] font-medium text-[#005eb8] underline cursor-pointer hover:opacity-80"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Greeting */}
            <div className="flex flex-col gap-[12px]">
              <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121] font-[Noto_Sans]">
                {greeting}
              </h1>
              <p className="text-[16px] leading-[24px] text-[#6e6e6e] font-[Noto_Sans]">
                Here&apos;s an overview of your insurance policies and recent activities
              </p>
            </div>

            {/* Banner */}
            <div className="w-full h-[270px] rounded-[8px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] shrink-0">
              <img
                src={BANNER_IMG}
                alt="20% off motor insurance"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col gap-[20px]">
              <h2 className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">
                Quick Actions
              </h2>
              <div className="flex flex-row gap-[20px]">
                <button
                  onClick={() => navigate('/claims')}
                  className="flex-1 flex flex-col p-[16px] gap-[24px] bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-left cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-row gap-[12px]">
                    <ArrowRight className="w-[24px] h-[24px] text-[#212121] shrink-0" />
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">
                        Submit Claim
                      </span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">
                        Prepare documents for claims
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => navigate('/policies')}
                  className="flex-1 flex flex-col p-[16px] gap-[24px] bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-left cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-row gap-[12px]">
                    <div
                      className="w-[24px] h-[24px] rounded-full shrink-0"
                      style={{
                        background:
                          'linear-gradient(to right, rgba(0,94,184,0.10) 1%, rgba(92,85,235,0.10) 100%), #ffffff',
                      }}
                    />
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">
                        Buy New Policy
                      </span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">
                        Explore a wide range of policies
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => navigate('/help')}
                  className="flex-1 flex flex-col p-[16px] gap-[24px] bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] text-left cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-row gap-[12px]">
                    <div
                      className="w-[24px] h-[24px] rounded-full shrink-0"
                      style={{
                        background:
                          'linear-gradient(to right, rgba(0,94,184,0.10) 1%, rgba(92,85,235,0.10) 100%), #ffffff',
                      }}
                    />
                    <div className="flex flex-col gap-[4px]">
                      <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">
                        Help &amp; Support
                      </span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">
                        Learn more about our FAQs
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Your Coverage */}
            <div className="flex flex-col gap-[20px]">
              <div className="flex flex-row items-center gap-[28px]">
                <div className="flex flex-row items-center gap-[8px] flex-1">
                  <span className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">
                    Your Coverage
                  </span>
                  <span className="text-[20px] leading-[24px] text-[#6e6e6e] font-[Noto_Sans]">
                    ({model ? model.cards.reduce((s, c) => s + (c.hasCoverage ? 1 : 0), 0) + 2 : 5})
                  </span>
                </div>
                <button
                  onClick={() => navigate('/policies')}
                  className="flex flex-row items-center gap-[4px] cursor-pointer hover:opacity-70"
                >
                  <span className="text-[16px] text-[#0d6efd] font-[Noto_Sans]">View All</span>
                  <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-[20px]">
                {loading && !model
                  ? Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
                  : coverageCards.map((card) => (
                      <CoverageCard
                        key={card.productCode}
                        card={card}
                        onNavigate={() => navigate(`/product/${card.productCode}`)}
                      />
                    ))}

                {!loading &&
                  extraCards.map((ec) => (
                    <div
                      key={ec.code}
                      className="flex flex-col rounded-[8px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]"
                    >
                      <div className="flex flex-row items-center gap-[8px] px-[16px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                        <div className="flex flex-row items-center gap-[8px] flex-1">
                          <User className="w-[24px] h-[24px] text-[#212121]" />
                          <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">
                            {ec.name}
                          </span>
                        </div>
                        <StatusBadge covered={false} />
                      </div>
                      <div className="flex-1 bg-white px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px]">
                        <p className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                          {ec.desc}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Rewards */}
            <div className="flex flex-col gap-[20px]">
              <div className="flex flex-row items-center gap-[28px]">
                <span className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans] flex-1">
                  Rewards
                </span>
                <button
                  onClick={() => navigate('/rewards')}
                  className="flex flex-row items-center gap-[4px] cursor-pointer hover:opacity-70"
                >
                  <span className="text-[16px] text-[#0d6efd] font-[Noto_Sans]">View All</span>
                  <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                </button>
              </div>

              <div className="flex flex-row gap-[20px] overflow-x-auto scrollbar-hide pb-[4px]">
                {REWARD_CARDS.map((rc, i) => (
                  <div
                    key={i}
                    className="relative flex flex-col w-[313px] shrink-0 rounded-[8px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]"
                  >
                    <img
                      src={rc.img}
                      alt={rc.title}
                      className="w-[313px] h-[176px] object-cover rounded-tl-[8px] rounded-tr-[8px]"
                    />
                    <img
                      src={rc.logo}
                      alt="partner logo"
                      className="absolute top-[152px] left-[16px] w-[52px] h-[52px] rounded-full object-cover border-2 border-white"
                    />
                    <div className="flex flex-col justify-between p-[16px] gap-[24px] flex-1 bg-white rounded-bl-[8px] rounded-br-[8px]">
                      <div className="flex flex-col gap-[12px] mt-[20px]">
                        <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">
                          {rc.title}
                        </span>
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">
                          {rc.desc}
                        </span>
                      </div>
                      <button
                        onClick={() => navigate('/rewards')}
                        className="flex flex-row items-center justify-center px-[16px] py-[12px] gap-[10px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
                      >
                        <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">
                          {rc.btn}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => navigate('/rewards')}
                  className="flex items-center justify-center w-[40px] h-[40px] shrink-0 self-center cursor-pointer hover:opacity-70"
                >
                  <ChevronRight className="w-[40px] h-[40px] text-[#212121]" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8]">
            <p className="text-[14px] leading-[21px] text-white font-[Noto_Sans]">
              Copyright &copy; 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
            </p>
            <p className="text-[14px] leading-[21px] text-right text-white font-[Noto_Sans]">
              All Rights Reserved.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

// ── Coverage Card sub-component ───────────────────────────────────────────
function CoverageCard({
  card,
  onNavigate,
}: {
  card: DashboardCard;
  onNavigate: () => void;
}) {
  const isTravelCard = card.productCode === 'TR01';

  return (
    <div className="flex flex-col rounded-[8px] overflow-hidden shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
      {/* Card header */}
      <div className="flex flex-row items-center gap-[8px] px-[16px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
        <div className="flex flex-row items-center gap-[8px] flex-1">
          <ProductIcon code={card.productCode} />
          <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">
            {card.productName}
          </span>
        </div>
        <StatusBadge covered={card.hasCoverage} />
      </div>

      {/* Card body */}
      <div className="flex-1 bg-white px-[16px] py-[16px] rounded-bl-[8px] rounded-br-[8px] flex flex-col gap-[16px]">
        {/* Per-card error */}
        {card.errorMessage && (
          <div className="flex flex-row items-center justify-between gap-[8px] px-[12px] py-[8px] bg-[#fff3cd] rounded-[8px]">
            <span className="text-[12px] text-[#856404] font-[Noto_Sans]">{card.errorMessage}</span>
          </div>
        )}

        {/* Travel nudge */}
        {isTravelCard && (
          <div
            className="flex flex-row items-center px-[12px] py-[8px] gap-[8px] rounded-[8px] border border-[#e0e0e0]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
            }}
          >
            <span
              className="flex-1 text-[14px] font-medium leading-[21px] font-[Noto_Sans]"
              style={{
                background: 'linear-gradient(to right, #005eb8 1%, #5c55eb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              New trip? Get covered in 2 minutes.
            </span>
            <button
              onClick={onNavigate}
              className="flex items-center justify-center px-[16px] py-[8px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity shrink-0"
            >
              <span className="text-[14px] font-medium leading-[21px] text-white font-[Noto_Sans]">
                Buy Now
              </span>
            </button>
          </div>
        )}

        {/* Not covered — upsell text */}
        {!card.hasCoverage && !card.errorMessage && (
          <p className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
            {card.productCode === 'MO01'
              ? 'Protect your car from $X/year with your pre-filled details. Get quote '
              : `Get ${card.productName} coverage from $X/year with your pre-filled details. Get quote `}
            <span
              onClick={onNavigate}
              className="text-[#005eb8] underline cursor-pointer"
            >
              here
            </span>
            .
          </p>
        )}

        {/* Recent items — SCRUM-19 Appendix A: read PascalCase UOI fields from item.raw */}
        {card.recentItems.map((item: DashboardItem, idx: number) => {
          const raw = item.raw;
          // Policy number: PolicyNo → OrderId → '—'
          const policyNo = rawPolicyNo(raw);
          // Plan/product name: ProductName → '—'
          const planName = rawProductName(raw);
          // Status: PolicyStatus (2 = "In Force")
          const itemStatus = rawPolicyStatus(raw);
          // Display title: ProductName from raw preferred
          const displayTitle = planName !== '\u2014' ? planName : '\u2014';
          // Navigate key: OrderId preferred
          const orderId = raw['OrderId'] != null ? String(raw['OrderId']) : policyNo;

          return (
            <button
              key={orderId !== '\u2014' ? orderId : idx}
              onClick={() => navigate(`/policy/${orderId !== '\u2014' ? orderId : ''}`)}
              className="flex flex-row items-center px-[12px] py-[12px] gap-[4px] bg-[#f9f9f9] rounded-[12px] w-full text-left cursor-pointer hover:bg-[#f0f0f0] transition-colors"
            >
              <div className="flex flex-col gap-[4px] flex-1">
                <div className="flex flex-row items-center gap-[8px]">
                  <span className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">
                    {displayTitle}
                  </span>
                  {itemStatus && (
                    <span
                      className={`text-[12px] font-medium px-[6px] py-[2px] rounded-full font-[Noto_Sans] ${
                        itemStatus.toLowerCase().includes('force')
                          ? 'bg-[#e6f4ea] text-[#1e7e34]'
                          : itemStatus.toLowerCase().includes('expired')
                          ? 'bg-[#fce8e6] text-[#c62828]'
                          : itemStatus.toLowerCase().includes('renewal')
                          ? 'bg-[#fff3e0] text-[#e65100]'
                          : 'bg-[#f5f5f5] text-[#6e6e6e]'
                      }`}
                    >
                      {itemStatus}
                    </span>
                  )}
                </div>
                <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">
                  Policy No: {policyNo}
                </span>
              </div>
              <ChevronRight className="w-[16px] h-[16px] text-[#212121] shrink-0" />
            </button>
          );
        })}

        {/* Fallback row when covered but no items returned — no hardcoded policy number */}
        {card.hasCoverage && card.recentItems.length === 0 && !card.errorMessage && (
          <button
            onClick={onNavigate}
            className="flex flex-row items-center px-[12px] py-[12px] gap-[4px] bg-[#f9f9f9] rounded-[12px] w-full text-left cursor-pointer hover:bg-[#f0f0f0] transition-colors"
          >
            <div className="flex flex-col gap-[4px] flex-1">
              <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">
                Policy No: &mdash;
              </span>
            </div>
            <ChevronRight className="w-[16px] h-[16px] text-[#212121] shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
