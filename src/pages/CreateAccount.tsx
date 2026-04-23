import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronLeft } from 'lucide-react';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';
const HERO_URL = 'https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__';

// Flow states for the Create Account step 1 (NRIC/email/OTP)
type Step1State = 'empty' | 'filled' | 'otp-sent' | 'otp-filled' | 'email-error' | 'otp-error';

export default function CreateAccount() {
  const navigate = useNavigate();

  // Form fields
  const [nric, setNric] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  // UI state
  const [otpSent, setOtpSent] = useState(false);
  const [showOtpToast, setShowOtpToast] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [otpError, setOtpError] = useState('');

  // Determine current visual state
  const hasFilledFields = nric.length > 0 && dob.length > 0 && email.length > 0;

  // Auto-dismiss OTP toast
  useEffect(() => {
    if (showOtpToast) {
      const t = setTimeout(() => setShowOtpToast(false), 3000);
      return () => clearTimeout(t);
    }
  }, [showOtpToast]);

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleGetOtp = () => {
    if (!isValidEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmailError('');
    setOtpSent(true);
    setShowOtpToast(true);
  };

  const handleResend = () => {
    setOtp('');
    setOtpError('');
    setShowOtpToast(true);
  };

  const handleNext = () => {
    // Validate email
    if (!isValidEmail(email)) {
      setEmailError('Invalid email address');
      return;
    }
    setEmailError('');

    // If OTP has been sent, validate OTP (prototype: accept any non-empty)
    if (otpSent) {
      if (otp.length === 0) {
        setOtpError('Invalid OTP');
        return;
      }
      setOtpError('');
      navigate('/create-account-password');
      return;
    }

    // If not yet sent OTP, require it
    if (!otpSent) {
      setEmailError('');
      // Navigate to password step directly if all fields filled (prototype)
      navigate('/create-account-password');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      {/* Main content row */}
      <div className="flex flex-row flex-1">
        {/* Left panel */}
        <div
          className="flex-1 flex flex-col items-center justify-center py-[24px] px-[16px] md:py-[48px] md:px-[32px] min-h-screen md:min-h-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
          }}
        >
          {/* Card */}
          <div
            className="w-full max-w-[420px] flex flex-col items-center gap-[32px] py-[32px] px-[24px] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)',
            }}
          >
            {/* Header */}
            <div className="flex flex-col items-center gap-[12px] w-full">
              <img src={LOGO_URL} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
              <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Create Account</p>
              <p className="text-[16px] leading-[24px] text-center text-[#212121]">
                Check that information you provide is accurate before proceeding.
              </p>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-[16px] w-full">
              {/* NRIC/FIN */}
              <div className="flex flex-col gap-[12px] w-full">
                <p className="text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</p>
                <input
                  type="text"
                  value={nric}
                  onChange={(e) => setNric(e.target.value)}
                  className="w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] outline-none focus:border-[#005eb8]"
                />
              </div>

              {/* Date of Birth */}
              <div className="flex flex-col gap-[12px] w-full">
                <p className="text-[14px] leading-[21px] text-[#212121]">Date of Birth</p>
                <div className="relative w-full">
                  <input
                    type="text"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    placeholder="DD/MM/YYYY"
                    className="w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] outline-none focus:border-[#005eb8] pr-[48px]"
                  />
                  <Calendar className="absolute right-[16px] top-1/2 -translate-y-1/2 w-[24px] h-[24px] text-[#212121] pointer-events-none" />
                </div>
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-[12px] w-full">
                <p className="text-[14px] leading-[21px] text-[#212121]">Email Address</p>

                {/* Email input row — shows Get OTP button when not yet sent, Resend when sent */}
                <div className={`flex flex-row items-center w-full h-[56px] px-[16px] py-[12px] bg-white rounded-[8px] border ${emailError ? 'border-[#dc3545]' : 'border-[#000000]'} gap-[8px]`}>
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                    className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                  />
                  {!otpSent && email.length > 0 && (
                    <button
                      onClick={handleGetOtp}
                      className="flex items-center justify-center px-[16px] py-[8px] h-[32px] bg-white rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity shrink-0"
                    >
                      <span className="text-[14px] font-medium leading-[21px] text-[#005eb8]">Get OTP</span>
                    </button>
                  )}
                  {otpSent && (
                    <button
                      onClick={handleResend}
                      className="flex items-center justify-center px-[16px] py-[8px] h-[32px] bg-white rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity shrink-0"
                    >
                      <span className="text-[14px] font-medium leading-[21px] text-[#005eb8]">Resend</span>
                    </button>
                  )}
                </div>
                {emailError && (
                  <div className="flex flex-row items-center gap-[8px]">
                    <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                      <span className="text-white text-[10px] font-bold">!</span>
                    </div>
                    <p className="text-[12px] leading-[16.8px] text-[#dc3545]">{emailError}</p>
                  </div>
                )}

                {/* OTP input — shown after OTP sent */}
                {otpSent && (
                  <div className="flex flex-col gap-[12px] w-full">
                    <div className={`w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border ${otpError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => { setOtp(e.target.value); setOtpError(''); }}
                        placeholder="Enter code"
                        className="w-full text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none placeholder:text-[#8d8d8d]"
                      />
                    </div>
                    {otpError && (
                      <div className="flex flex-row items-center gap-[8px]">
                        <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                          <span className="text-white text-[10px] font-bold">!</span>
                        </div>
                        <p className="text-[12px] leading-[16.8px] text-[#dc3545]">{otpError}</p>
                      </div>
                    )}
                    <p
                      className="text-[14px] leading-[21px] text-[#0d6efd] cursor-pointer"
                      onClick={handleResend}
                    >
                      Didn&apos;t receive a code? Resend
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Next button */}
            <button
              onClick={handleNext}
              className="flex flex-row items-center justify-center px-[40px] py-[14px] gap-[10px] w-full bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="text-[16px] font-medium leading-[24px] text-white">Next</span>
            </button>
          </div>

          {/* Footer links */}
          <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              Already have an account?{' '}
              <span
                onClick={() => navigate('/login')}
                className="text-[#005eb8] underline cursor-pointer"
              >
                Log in
              </span>
            </p>
            <p className="text-[14px] leading-[21px] text-center text-[#6e6e6e]">
              If you&apos;re experiencing login issues, please contact us at{' '}
              <a href="mailto:help@uoi.com.sg" className="text-[#005eb8] underline">
                help@uoi.com.sg
              </a>
              .
            </p>
          </div>
        </div>

        {/* Right panel — hero image (desktop only) */}
        <div className="hidden md:block md:flex-1 relative">
          <img
            src={HERO_URL}
            alt="Woman at airport"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-row items-center justify-between px-[24px] py-[16px] w-full bg-[#005eb8]">
        <p className="text-[14px] leading-[21px] text-white">
          Copyright &copy; 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
        </p>
        <p className="text-[14px] leading-[21px] text-right text-white">All Rights Reserved.</p>
      </div>

      {/* OTP sent toast */}
      {showOtpToast && (
        <div
          className="fixed top-[24px] left-1/2 -translate-x-1/2 flex flex-row items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] z-50"
        >
          <div className="w-[16px] h-[16px] rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">✓</span>
          </div>
          <p className="text-[14px] leading-[21px] text-[#212121]">OTP sent to email address.</p>
        </div>
      )}
    </div>
  );
}
