import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';
const HERO_URL = 'https://s3-alpha-sig.figma.com/img/aab6/0921/4d0afc4bf990cf584c0c3c3e94ab342d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=evV6xk8x8mXwhl5DIkzHg2YvXWJLdjUEE4QzPiw6skwI8IIpjBvimdVwPWI3lvrYlZLeVrGLuFRhJSyQ4GLkoIysQRqfpOJ8dmtuYTF0s9CS2fmpshgKg~eT~~cvuqARWBTTgJbpm4EKFFQe~kRYW2YGiRqEXepHLEst6q0xBDgHIiQabxEZE9VchjDafhutP34bXOqxyem451w8M82FG1pcJ~uI8MojTj-DkPpVSG9U6c-dXDkuPq2ZLzeGBzySFlIhRmWkDUzHDYlXHEUa6ro4WFSx71OMT6F2uglnWSRUKZQXRbtGsylqIereApngRcCLus72riI1Hx4ANuxYcA__';

function checkPasswordReqs(pw: string) {
  return {
    length: pw.length >= 8,
    casing: /[a-z]/.test(pw) && /[A-Z]/.test(pw),
    symbol: /[0-9!@#$%^&*]/.test(pw),
  };
}

export default function CreateAccountPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  const reqs = checkPasswordReqs(password);
  const allReqsMet = reqs.length && reqs.casing && reqs.symbol;

  const handleCreateAccount = () => {
    let hasError = false;

    if (!allReqsMet) {
      setPasswordError('Password must be at least 8 characters and include letters and numbers.');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (password !== confirmPassword) {
      setConfirmError('Password do not match, try again.');
      hasError = true;
    } else {
      setConfirmError('');
    }

    if (hasError) return;

    // Prototype: always navigate to dashboard
    setTimeout(() => navigate('/dashboard'), 500);
  };

  const ReqIcon = ({ met }: { met: boolean }) => (
    <div
      className={`w-[16px] h-[16px] rounded-full border-2 flex items-center justify-center shrink-0 ${
        met ? 'bg-[#22c55e] border-[#22c55e]' : 'border-[#6e6e6e] bg-transparent'
      }`}
    >
      {met && <span className="text-white text-[9px] font-bold">✓</span>}
    </div>
  );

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
              <p className="text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Set Password</p>
              <p className="text-[16px] leading-[24px] text-center text-[#212121]">
                Enter a password for your new account.
              </p>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-[32px] w-full">
              <div className="flex flex-col gap-[16px] w-full">
                {/* Password field */}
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
                      onChange={(e) => { setPassword(e.target.value); setPasswordError(''); }}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="shrink-0 cursor-pointer"
                      type="button"
                    >
                      {showPassword
                        ? <EyeOff className="w-[24px] h-[24px] text-[#212121]" />
                        : <Eye className="w-[24px] h-[24px] text-[#212121]" />}
                    </button>
                  </div>

                  {/* Password error */}
                  {passwordError && (
                    <div className="flex flex-row items-start gap-[8px]">
                      <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0 mt-[1px]">
                        <span className="text-white text-[10px] font-bold">!</span>
                      </div>
                      <p className="text-[12px] leading-[16.8px] text-[#dc3545]">{passwordError}</p>
                    </div>
                  )}

                  {/* Password requirements — shown when no error */}
                  {!passwordError && (
                    <div className="flex flex-col gap-[8px]">
                      <p className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Your password must contain at least:</p>
                      <div className="flex flex-row items-center gap-[8px]">
                        <ReqIcon met={reqs.length} />
                        <p className="text-[12px] leading-[16.8px] text-[#6e6e6e]">8 characters</p>
                      </div>
                      <div className="flex flex-row items-center gap-[8px]">
                        <ReqIcon met={reqs.casing} />
                        <p className="text-[12px] leading-[16.8px] text-[#6e6e6e]">1 uppercase and lowercase letter</p>
                      </div>
                      <div className="flex flex-row items-center gap-[8px]">
                        <ReqIcon met={reqs.symbol} />
                        <p className="text-[12px] leading-[16.8px] text-[#6e6e6e]">1 number or symbol (e.g. !, @, #)</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password field */}
                <div className="flex flex-col gap-[12px] w-full">
                  <p className="text-[14px] leading-[21px] text-[#212121]">Confirm Password</p>
                  <div
                    className={`flex flex-row items-center justify-between w-full h-[48px] px-[16px] py-[12px] bg-white rounded-[8px] border ${
                      confirmError ? 'border-[#dc3545]' : 'border-[#000000]'
                    } gap-[8px]`}
                  >
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setConfirmError(''); }}
                      className="flex-1 text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                    />
                    <button
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="shrink-0 cursor-pointer"
                      type="button"
                    >
                      {showConfirmPassword
                        ? <EyeOff className="w-[24px] h-[24px] text-[#212121]" />
                        : <Eye className="w-[24px] h-[24px] text-[#212121]" />}
                    </button>
                  </div>
                  {confirmError && (
                    <div className="flex flex-row items-center gap-[8px]">
                      <div className="w-[16px] h-[16px] rounded-full bg-[#dc3545] flex items-center justify-center shrink-0">
                        <span className="text-white text-[10px] font-bold">!</span>
                      </div>
                      <p className="text-[12px] leading-[16.8px] text-[#dc3545]">{confirmError}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Create Account button */}
              <button
                onClick={handleCreateAccount}
                className="flex flex-row items-center justify-center px-[40px] py-[14px] gap-[10px] w-full bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
              >
                <span className="text-[16px] font-medium leading-[24px] text-white">Create Account</span>
              </button>
            </div>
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
    </div>
  );
}
