import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';
const HERO_URL = 'https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const t = setTimeout(() => {
        setShowToast(false);
        navigate('/login?emailSent=1');
      }, 2500);
      return () => clearTimeout(t);
    }
  }, [showToast, navigate]);

  const handleSendEmail = () => {
    setShowToast(true);
  };

  const leftPanelBg = {
    background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
  };

  const cardBg = {
    background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)',
  };

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      {/* Toast */}
      {showToast && (
        <div className="fixed top-[24px] left-1/2 -translate-x-1/2 flex flex-row items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] z-50">
          <div className="w-[16px] h-[16px] rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">✓</span>
          </div>
          <p className="text-[14px] leading-[21px] text-[#212121]">Password reset email sent.</p>
        </div>
      )}

      <div className="flex flex-row flex-1">
        {/* Left panel */}
        <div
          className="flex-1 flex flex-col items-center justify-center py-[24px] px-[16px] md:py-[48px] md:px-[32px] min-h-screen md:min-h-0"
          style={leftPanelBg}
        >
          {/* Card */}
          <div
            className="w-full max-w-[420px] flex flex-col items-center gap-[32px] py-[32px] px-[24px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]"
            style={cardBg}
          >
            {/* Back button */}
            <button
              onClick={() => navigate(-1)}
              className="flex flex-row items-center gap-[4px] w-full cursor-pointer hover:opacity-70 transition-opacity"
            >
              <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
              <span className="text-[14px] leading-[21px] text-[#6e6e6e]">Back</span>
            </button>

            {/* Header */}
            <div className="flex flex-col items-center gap-[12px] w-full">
              <img src={LOGO_URL} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
              <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Forgot Password</p>
              <p className="text-[16px] leading-[24px] text-center text-[#212121]">
                Enter your account&apos;s email address and we&apos;ll send you an email to reset password
              </p>
            </div>

            {/* Email field */}
            <div className="flex flex-col gap-[16px] w-full">
              <div className="flex flex-col gap-[12px] w-full">
                <p className="text-[14px] leading-[21px] text-[#212121]">Email</p>
                <div className="flex flex-row items-center w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000]">
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Send Email button */}
            <button
              onClick={handleSendEmail}
              className="flex flex-row items-center justify-center px-[40px] py-[14px] gap-[10px] w-full bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="text-[16px] font-medium leading-[24px] text-white">Send Email</span>
            </button>
          </div>

          {/* Footer links */}
          <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              Don&apos;t have an account?{' '}
              <span onClick={() => navigate('/create-account')} className="text-[#005eb8] underline cursor-pointer">
                Create an account
              </span>
            </p>
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              If you&apos;re experiencing login issues, please contact us at{' '}
              <a href="mailto:help@uoi.com.sg" className="text-[#005eb8] underline">help@uoi.com.sg</a>.
            </p>
          </div>
        </div>

        {/* Right panel */}
        <div className="hidden md:block md:flex-1 relative">
          <img src={HERO_URL} alt="Woman at airport" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-row items-center justify-between px-[24px] py-[16px] w-full bg-[#005eb8]">
        <p className="text-[14px] leading-[21px] text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</p>
        <p className="text-[14px] leading-[21px] text-right text-white">All Rights Reserved.</p>
      </div>
    </div>
  );
}
