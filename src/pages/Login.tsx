import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';
const HERO_URL = 'https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__';

// Login flow states:
// 'login'         — standard login form (empty or filled)
// 'otp'           — new device OTP verification
// 'wrong-password'— login form with wrong password error
type LoginView = 'login' | 'otp' | 'wrong-password';

export default function Login() {
  const navigate = useNavigate();

  // Form state
  const [nric, setNric] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // OTP state
  const [otpCode, setOtpCode] = useState('');
  const [otpResent, setOtpResent] = useState(false);

  // View state
  const [view, setView] = useState<LoginView>('login');

  // Toast state
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  // Check URL params for toast (e.g. after password reset)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('passwordReset') === '1') {
      showToast('Password updated successfully.');
    } else if (params.get('emailSent') === '1') {
      showToast('Password reset email sent.');
    }
  }, []);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast.visible) {
      const t = setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 4000);
      return () => clearTimeout(t);
    }
  }, [toast.visible]);

  function showToast(message: string) {
    setToast({ message, visible: true });
  }

  const handleLogin = () => {
    if (!nric) return;
    if (!password) return;

    // Simulate wrong password scenario for demo (if password is short)
    if (password.length < 6) {
      setPasswordError('Wrong password');
      setView('wrong-password');
      return;
    }

    setPasswordError('');
    setView('otp');
  };

  const handleVerify = () => {
    // Accept any OTP — prototype
    setTimeout(() => navigate('/dashboard'), 500);
  };

  const handleResendOtp = () => {
    setOtpResent(true);
    setOtpCode('');
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  const leftPanelBg = {
    background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff',
  };

  const cardBg = {
    background: 'radial-gradient(circle, rgba(255,255,255,0.56) 0%, rgba(255,255,255,0.08) 100%), rgba(255,255,255,0.70)',
  };

  // ── OTP View ──────────────────────────────────────────────────────────────
  if (view === 'otp') {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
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
              {/* Header */}
              <div className="flex flex-col items-center gap-[12px] w-full">
                <img src={LOGO_URL} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
                <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Logging in on a new device?</p>
                <p className="text-[16px] leading-[24px] text-center text-[#212121]">
                  We&apos;ve sent a one-time password (OTP) to<br />ch****@gmail.com
                </p>
              </div>

              {/* OTP input */}
              <div className="flex flex-col gap-[16px] w-full">
                <div className="flex flex-col gap-[8px] w-full">
                  <div className="flex flex-col gap-[12px] w-full">
                    <p className="text-[14px] leading-[21px] text-[#212121]">Enter Code</p>
                    <div className="flex flex-row items-center w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000]">
                      <input
                        type="text"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[8px] w-full">
                  <p className="text-[14px] leading-[21px] text-[#6e6e6e]">
                    Didn&apos;t receive a code?{' '}
                    <span
                      onClick={handleResendOtp}
                      className="text-[#005eb8] underline cursor-pointer"
                    >
                      Resend
                    </span>
                  </p>
                </div>
              </div>

              {/* Verify button */}
              <button
                onClick={handleVerify}
                className="flex flex-row items-center justify-center px-[40px] py-[14px] gap-[10px] w-full bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
              >
                <span className="text-[16px] font-medium leading-[24px] text-white">Verify</span>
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

  // ── Login View (default + wrong-password) ─────────────────────────────────
  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      {/* Toast */}
      {toast.visible && (
        <div className="fixed top-[24px] left-1/2 -translate-x-1/2 flex flex-row items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] z-50">
          <div className="w-[16px] h-[16px] rounded-full bg-[#22c55e] flex items-center justify-center shrink-0">
            <span className="text-white text-[10px] font-bold">✓</span>
          </div>
          <p className="text-[14px] leading-[21px] text-[#212121]">{toast.message}</p>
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
            {/* Header */}
            <div className="flex flex-col items-center gap-[12px] w-full">
              <img src={LOGO_URL} alt="UOI Logo" className="w-[100px] h-[50px] object-contain" />
              <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Welcome to UOI Customer Portal</p>
              <p className="text-[16px] leading-[24px] text-center text-[#212121]">Manage all your policies in one portal.</p>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-[16px] w-full">
              {/* NRIC/FIN */}
              <div className="flex flex-col gap-[12px] w-full">
                <p className="text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</p>
                <div className="flex flex-row items-center w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000]">
                  <input
                    type="text"
                    value={nric}
                    onChange={(e) => setNric(e.target.value)}
                    className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-[8px] w-full">
                <div className="flex flex-col gap-[12px] w-full">
                  <p className="text-[14px] leading-[21px] text-[#212121]">Password</p>
                  <div
                    className={`flex flex-row items-center justify-between w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border ${
                      passwordError ? 'border-[#dc3545]' : 'border-[#000000]'
                    } gap-[8px]`}
                  >
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setPasswordError(''); if (view === 'wrong-password') setView('login'); }}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="shrink-0 cursor-pointer"
                    >
                      {showPassword
                        ? <EyeOff className="w-[24px] h-[24px] text-[#212121]" />
                        : <Eye className="w-[24px] h-[24px] text-[#212121]" />}
                    </button>
                  </div>
                </div>

                {/* Wrong password error */}
                {passwordError && (
                  <div className="flex flex-row items-center gap-[8px]">
                    <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                      <span className="text-white text-[10px] font-bold">!</span>
                    </div>
                    <p className="text-[12px] leading-[16.8px] text-[#dc3545]">{passwordError}</p>
                  </div>
                )}
              </div>

              {/* Forgot password */}
              <p
                onClick={handleForgotPassword}
                className="text-[14px] leading-[21px] text-[#6e6e6e] underline cursor-pointer"
              >
                Forgot password?
              </p>
            </div>

            {/* Login button */}
            <button
              onClick={handleLogin}
              className="flex flex-row items-center justify-center px-[40px] py-[14px] gap-[10px] w-full bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="text-[16px] font-medium leading-[24px] text-white">Login</span>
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
