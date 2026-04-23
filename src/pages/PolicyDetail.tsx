import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  HelpCircle, Bell, User, ChevronDown, ChevronRight,
  LayoutDashboard, List, ShieldCheck, Download, Pencil
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { downloadPolicyDocument } from '../api/uoi';

const LOGO_URL = 'https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__';

const TABS = ['Policy Details', 'Contact Information', 'Document History', 'Payment History', 'Others'];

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

export default function PolicyDetail() {
  const navigate = useNavigate();
  const { policyId } = useParams<{ policyId: string }>();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Policy Details');

  // Contact info state
  const [contactNumber, setContactNumber] = useState('91234567');
  const [emailAddress, setEmailAddress] = useState('chriswong@gmail.com');
  const [mailingAddress, setMailingAddress] = useState('BLK 123A #01-01 S.123456');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveChanges = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const downloadUrl = downloadPolicyDocument(policyId ?? 'PNF320104124A23');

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
          {/* Top section — white bg with breadcrumbs, title, tabs */}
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
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">InsureTravel (Annual Trip) - PNF320104124A23</span>
              </div>

              {/* Title row */}
              <div className="flex flex-row items-start gap-[24px]">
                <div className="flex flex-col gap-[12px] flex-1">
                  <div className="flex flex-row items-center gap-[12px]">
                    <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121] font-[Noto_Sans]">InsureTravel (Annual Trip)</h1>
                    <div className="flex flex-row items-center gap-[4px] px-[8px] py-[2px] bg-[#d8ffe2] rounded-[12px]">
                      <ShieldCheck className="w-[14px] h-[14px] text-[#1e7e34]" />
                      <span className="text-[12px] font-medium text-[#1e7e34] font-[Noto_Sans]">In Force</span>
                    </div>
                  </div>
                  <div className="flex flex-row items-center gap-[8px]">
                    <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Policy No:</span>
                    <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">PNF320104124A23</span>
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

              {/* Tabs */}
              <div className="flex flex-row items-center border-b border-[#e0e0e0]">
                {TABS.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex flex-col items-center px-[12px] py-[12px] gap-[4px] cursor-pointer transition-colors relative ${
                      activeTab === tab ? 'text-[#005eb8]' : 'text-[#212121] hover:text-[#005eb8]'
                    }`}
                  >
                    <span className={`text-[14px] leading-[21px] font-[Noto_Sans] ${
                      activeTab === tab ? 'font-medium text-[#005eb8]' : 'text-[#212121]'
                    }`}>{tab}</span>
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#005eb8] rounded-full" />
                    )}
                  </button>
                ))}
              </div>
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

              {/* ── Policy Details Tab ── */}
              {activeTab === 'Policy Details' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  {/* Card header */}
                  <div className="flex flex-row items-center px-[24px] py-[16px] gap-[24px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Policy Details</span>
                  </div>
                  {/* Card body */}
                  <div className="flex flex-col gap-[24px] px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    {/* Row 1 */}
                    <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Insured Person(s)</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Chris Wong</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Coverage Period</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">1/1/2026 - 31/12/2026</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Premium Amount</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">$265.20</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Premium Due Date</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">NA (Non-Renewal)</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Recurring Payment</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">No (Non-Renewal)</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Payment Method</span>
                        <div className="flex flex-row items-center gap-[8px]">
                          <MastercardIcon />
                          <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">****9111</span>
                        </div>
                      </div>
                    </div>
                    {/* Row 2 */}
                    <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Product Name</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">InsureTravel</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Trip Type</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Annual Trip</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Group Type</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Individual/Group</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Plan Type</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Value</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Destination Area</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Area 2</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Number of Insured</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">1 Adult</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Contact Information Tab ── */}
              {activeTab === 'Contact Information' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  {/* Header */}
                  <div className="flex flex-col gap-[12px] px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Contact Information</span>
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">All policy documents will be sent to the contact information tied to this specific policy.</span>
                  </div>
                  {/* Body */}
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
                  {/* Footer */}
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
              {activeTab === 'Document History' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-row items-center px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Document History</span>
                  </div>
                  <div className="flex flex-col px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    {/* Table */}
                    <div className="flex flex-col">
                      {/* Header row */}
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-[#f9f9f9] rounded-tl-[8px] rounded-tr-[8px] border-t border-r border-l border-[#000000]">
                        <div className="flex-1">
                          <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Doc Name</span>
                        </div>
                        <div className="flex-1">
                          <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Doc Date</span>
                        </div>
                        <div className="w-[120px]">
                          <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Actions</span>
                        </div>
                      </div>
                      {/* Row 1 */}
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white border-t border-r border-l border-[#000000]">
                        <div className="flex-1">
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Renewal Notice 1</span>
                        </div>
                        <div className="flex-1">
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">20 Jan 2026</span>
                        </div>
                        <div className="w-[120px] flex flex-row items-center gap-[10px]">
                          <button className="cursor-pointer hover:opacity-70">
                            <Pencil className="w-[20px] h-[20px] text-[#212121]" />
                          </button>
                          <a href={downloadPolicyDocument(policyId ?? '')} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:opacity-70">
                            <Download className="w-[20px] h-[20px] text-[#212121]" />
                          </a>
                        </div>
                      </div>
                      {/* Row 2 */}
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white rounded-bl-[8px] rounded-br-[8px] border border-[#000000]">
                        <div className="flex-1">
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Renewal Notice 2</span>
                        </div>
                        <div className="flex-1">
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">20 Jan 2026</span>
                        </div>
                        <div className="w-[120px] flex flex-row items-center gap-[10px]">
                          <button className="cursor-pointer hover:opacity-70">
                            <Pencil className="w-[20px] h-[20px] text-[#212121]" />
                          </button>
                          <a href={downloadPolicyDocument(policyId ?? '')} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:opacity-70">
                            <Download className="w-[20px] h-[20px] text-[#212121]" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Payment History Tab ── */}
              {activeTab === 'Payment History' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-row items-center px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Payment History</span>
                  </div>
                  <div className="flex flex-col px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    <div className="flex flex-col">
                      {/* Header */}
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-[#f9f9f9] rounded-tl-[8px] rounded-tr-[8px] border-t border-r border-l border-[#000000]">
                        <div className="w-[180px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Transaction Date</span></div>
                        <div className="w-[160px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Transaction Type</span></div>
                        <div className="w-[170px]"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Payment Method</span></div>
                        <div className="flex-1"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Amount</span></div>
                        <div className="flex-1"><span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Status</span></div>
                      </div>
                      {/* Row 1 */}
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white border-t border-r border-l border-[#000000]">
                        <div className="w-[180px]"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">PNF320104124A23</span></div>
                        <div className="w-[160px]"><span className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">AXS Bill Collection</span></div>
                        <div className="w-[170px] flex flex-row items-center gap-[8px]">
                          <MastercardIcon />
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">****9111</span>
                        </div>
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">$265.20</span></div>
                        <div className="flex-1">
                          <span className="text-[12px] font-medium px-[8px] py-[4px] rounded-full bg-[#d8ffe2] text-[#1e7e34] font-[Noto_Sans]">Successful</span>
                        </div>
                      </div>
                      {/* Row 2 */}
                      <div className="flex flex-row items-center gap-[24px] px-[24px] py-[12px] bg-white rounded-bl-[8px] rounded-br-[8px] border border-[#000000]">
                        <div className="w-[180px]"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">PNF320104124A23</span></div>
                        <div className="w-[160px]"><span className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">AXS Bill Collection</span></div>
                        <div className="w-[170px] flex flex-row items-center gap-[8px]">
                          <MastercardIcon />
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">****9111</span>
                        </div>
                        <div className="flex-1"><span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">$265.20</span></div>
                        <div className="flex-1">
                          <span className="text-[12px] font-medium px-[8px] py-[4px] rounded-full bg-[#fce8e6] text-[#c62828] font-[Noto_Sans]">Unsuccessful</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Others Tab ── */}
              {activeTab === 'Others' && (
                <div className="flex flex-col rounded-[8px] border border-[#000000] overflow-hidden">
                  <div className="flex flex-col gap-[12px] px-[24px] py-[16px] bg-white border-b border-[#000000] rounded-tl-[8px] rounded-tr-[8px]">
                    <span className="text-[18px] font-bold leading-[27px] text-[#212121] font-[Noto_Sans]">Others</span>
                    <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">If this policy is purchased via an agent, please contact agent-in-charge for any updates or changes to policy.</span>
                  </div>
                  <div className="flex flex-col px-[24px] py-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                    <div className="grid grid-cols-3 gap-x-[24px] gap-y-[16px]">
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Agent-in-Charge (Agent ID)</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">Albert Tan (102434123)</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Mobile Number</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">9812 32345</span>
                      </div>
                      <div className="flex flex-col gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Email Address</span>
                        <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">albertan@aia.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom note */}
              <p className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">
                For any amendments to your policy, please contact{' '}
                <a href="mailto:help@uoi.com.sg" className="text-[#005eb8] underline">help@uoi.com.sg</a>.
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8]">
            <p className="text-[14px] leading-[21px] text-white font-[Noto_Sans]">
              Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
            </p>
            <p className="text-[14px] leading-[21px] text-right text-white font-[Noto_Sans]">All Rights Reserved.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
