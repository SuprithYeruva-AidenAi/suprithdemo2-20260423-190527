import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Shield, File, Settings, PanelLeft } from 'lucide-react';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';

const navItems = [
  { label: 'Dashboard', icon: Home, path: '/dashboard' },
  { label: 'Policies', icon: Shield, path: '/policies' },
  { label: 'Claims', icon: File, path: '/claims' },
  { label: 'Rewards', icon: Settings, path: '/rewards' },
];

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

export default function Sidebar({ open, onToggle }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className={`h-full shrink-0 flex flex-col justify-between bg-white border-r border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] transition-all duration-300 overflow-hidden ${
        open ? 'w-[240px]' : 'w-[64px]'
      }`}
    >
      <div className="flex flex-col gap-[24px] p-[16px] pt-[24px]">
        {/* Logo */}
        <div className="flex flex-col gap-[10px]">
          {open && (
            <img
              src={LOGO_URL}
              alt="UOI Logo"
              className="w-[100px] h-[51px] object-contain"
            />
          )}
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-[12px]">
          {navItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (item.path === '/dashboard' && location.pathname === '/');
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-row items-center gap-[12px] px-[12px] py-[10px] rounded-[8px] w-full text-left transition-colors ${
                  isActive
                    ? 'bg-[linear-gradient(to_right,_rgba(0,94,184,0.10)_1%,_rgba(92,85,235,0.10)_100%)]'
                    : 'hover:bg-[#f5f5f5]'
                }`}
              >
                <Icon
                  className={`w-[24px] h-[24px] shrink-0 ${
                    isActive ? 'text-[#005eb8]' : 'text-[#212121]'
                  }`}
                />
                {open && (
                  <span
                    className={`text-[16px] font-[Noto_Sans] leading-[24px] ${
                      isActive
                        ? 'font-medium text-[#005eb8]'
                        : 'font-normal text-[#212121]'
                    }`}
                  >
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Collapse toggle */}
      <div className="flex flex-row justify-end items-center gap-[12px] px-[16px] py-[24px]">
        <button
          onClick={onToggle}
          className="cursor-pointer hover:opacity-70 transition-opacity"
        >
          <PanelLeft className="w-[24px] h-[24px] text-[#212121]" />
        </button>
      </div>
    </aside>
  );
}
