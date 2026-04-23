import { useNavigate } from 'react-router-dom';
import { Home, Shield, File, Settings, PanelLeft, HelpCircle, Bell, User } from 'lucide-react';

const LOGO_SRC = "https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__";

export default function ClaimSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      <div className="flex flex-row flex-1">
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

        <div className="flex-1 flex flex-col">
          <header className="flex flex-row items-center justify-end py-[12px] px-[24px] bg-[#ffffff] border-b border-[#000000] h-[56px]">
            <div className="flex flex-row items-center gap-[20px]">
              <HelpCircle className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <Bell className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <div className="w-[1px] h-[32px] bg-[#000000]/[0.09] rounded-full" />
              <User className="w-[32px] h-[32px] text-[#b3d1ff] cursor-pointer" />
            </div>
          </header>

          <main
            className="flex-1 flex flex-col items-center py-[48px] px-[32px] gap-[28px] overflow-y-auto"
            style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
          >
            <div className="flex flex-col gap-[60px] w-full max-w-[980px] flex-1">
              <div className="flex flex-row items-center gap-[4px]">
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] cursor-pointer" onClick={() => navigate('/dashboard')}>Dashboard</span>
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] mx-[2px]">›</span>
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] cursor-pointer" onClick={() => navigate('/claims')}>Claims</span>
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] mx-[2px]">›</span>
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Submit New Claim</span>
              </div>

              <div className="flex flex-col items-center justify-center px-[60px] py-[32px] gap-[32px] w-full max-w-[980px] rounded-[12px] flex-1">
                <div className="w-[120px] h-[120px] rounded-full bg-[#28a745] flex items-center justify-center">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                    <path d="M12 30L24 42L48 18" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-[20px] font-bold leading-[24px] text-[#212121] text-center">Thank you for your submission.</p>
                <p className="text-[16px] leading-[24px] text-[#212121] text-center max-w-[600px]">
                  We will process your claim submission and reach out within 14 working days. For further assistance, please contact us at 6222 7733 during business hours.
                </p>
                <div className="flex flex-col items-center gap-[16px]">
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="flex flex-row items-center justify-center px-[24px] py-[14px] gap-[10px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Return to Dashboard</span>
                  </button>
                  <span
                    className="text-[16px] font-medium leading-[24px] text-[#005eb8] cursor-pointer hover:underline"
                    onClick={() => navigate('/claims/submit')}
                  >
                    Submit another claim
                  </span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8] w-full">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="text-[14px] leading-[21px] text-right text-[#ffffff]">All Rights Reserved.</span>
      </footer>
    </div>
  );
}
