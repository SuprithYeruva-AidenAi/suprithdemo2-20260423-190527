import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Shield, File, Award, HelpCircle, Bell, User, PanelLeft, ChevronDown, ChevronUp, Send, MessageSquare, LayoutDashboard, ChevronRight } from 'lucide-react';

const LOGO_SRC = "https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__";

const TOPICS = [
  { title: 'Getting Started', description: 'Quick steps to help you begin using the portal.' },
  { title: 'Claim', description: 'Guidance on submitting, tracking, and managing claims.' },
  { title: 'Policy Management', description: 'Information on viewing, updating, and maintaining your policies.' },
  { title: 'Payments & Billing', description: 'Understand premiums, payments, and billing' },
  { title: 'Account & Settings', description: 'Help with login, personal details, and security settings.' },
];

const FAQ_SECTIONS = [
  {
    section: 'Getting Started',
    items: [
      'How do I access the UOI Customer Portal?',
      'How do I create a new account?',
      'What can I do on the UOI Customer Portal?',
    ],
  },
  {
    section: 'Claim',
    items: [
      'How do I submit a claim through the portal?',
      'What documents do I need to submit a claim?',
      'How long does it take to process my claim?',
      "Can I edit or withdraw a claim I've already submitted?",
    ],
  },
  {
    section: 'Policy Management',
    items: [
      'How do I view my active policies?',
      "What does 'Not Covered' mean on a policy card?",
      "What does 'Not Covered' mean on a policy card?",
      'How do I renew my policy?',
      'Can I make changes to an existing policy?',
      'How do I view my payment history for a policy?',
    ],
  },
  {
    section: 'Payment & Billing',
    items: [
      'Where can I view my upcoming premium payments?',
      'My payment failed. What should I do?',
      'How do I set up or cancel GIRO payments?',
    ],
  },
  {
    section: 'Account & Settings',
    items: [
      'How do I update my contact details?',
      'How do I close or deactivate my portal account?',
    ],
  },
];

const ANSWERS: Record<string, string> = {
  'How do I access the UOI Customer Portal?': 'You can access the UOI Customer Portal at portal.uoi.com.sg. Log in using your Singpass or NRIC/FIN credentials.',
  'How do I create a new account?': 'Click "Create an account" on the login page and follow the on-screen instructions to register with your NRIC/FIN.',
  'What can I do on the UOI Customer Portal?': 'You can view and manage your policies, submit claims, track claim status, download policy documents, and update your personal details.',
  'How do I submit a claim through the portal?': 'Navigate to the Claims section, click "Submit a Claim", select the relevant policy, fill in the claim details, and upload supporting documents.',
  'What documents do I need to submit a claim?': 'Required documents vary by claim type. Generally you will need a completed claim form, supporting receipts or invoices, and any relevant medical or police reports.',
  'How long does it take to process my claim?': 'Most claims are processed within 7–14 business days upon receipt of all required documents.',
  "Can I edit or withdraw a claim I've already submitted?": 'You may edit or withdraw a claim that is still under review. Contact our claims team at claims@uoi.com.sg for assistance.',
  'How do I view my active policies?': 'Go to the Policies section from the dashboard to see all your active policies.',
  "What does 'Not Covered' mean on a policy card?": "'Not Covered' indicates that the specific risk or event is excluded from your current policy coverage.",
  'How do I renew my policy?': 'You will receive a renewal notice before your policy expires. You can renew directly through the portal under the Policies section.',
  'Can I make changes to an existing policy?': 'Some policy changes can be made online. For major endorsements, please contact our customer service team.',
  'How do I view my payment history for a policy?': 'Open the policy detail page and scroll to the Payment History section to view all past transactions.',
  'Where can I view my upcoming premium payments?': 'Your upcoming premium payments are listed in the Policies section under each policy\'s detail page.',
  'My payment failed. What should I do?': 'Please check your payment details and try again. If the issue persists, contact us at (+65) 6222 7733.',
  'How do I set up or cancel GIRO payments?': 'You can set up or cancel GIRO payments by contacting our customer service team or visiting any UOI branch.',
  'How do I update my contact details?': 'Go to your Profile settings and update your contact information. Changes take effect immediately.',
  'How do I close or deactivate my portal account?': 'To deactivate your account, please contact us at contactus@uoi.com.sg with your request.',
};

export default function FAQ() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="h-screen w-full flex flex-col font-[Noto_Sans] overflow-hidden">
      <div className="flex flex-row flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[82px] h-full flex flex-col justify-between py-[24px] px-[16px] bg-[#ffffff] border-r border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] shrink-0">
          <div className="flex flex-col gap-[24px] items-center">
            <div className="flex flex-col gap-[5px] items-center">
              <img src={LOGO_SRC} alt="UOI Logo" className="w-[50px] h-[25px] object-contain" />
            </div>
            <nav className="flex flex-col gap-[12px] items-center w-full">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center justify-center w-[48px] h-[44px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer"
              >
                <Home className="w-[24px] h-[24px] text-[#212121]" />
              </button>
              <button
                onClick={() => navigate('/policies')}
                className="flex items-center justify-center w-[48px] h-[44px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer"
              >
                <Shield className="w-[24px] h-[24px] text-[#212121]" />
              </button>
              <button
                onClick={() => navigate('/claims')}
                className="flex items-center justify-center w-[48px] h-[44px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer"
              >
                <File className="w-[24px] h-[24px] text-[#212121]" />
              </button>
              <button
                onClick={() => navigate('/rewards')}
                className="flex items-center justify-center w-[48px] h-[44px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer"
              >
                <Award className="w-[24px] h-[24px] text-[#212121]" />
              </button>
            </nav>
          </div>
          <div className="flex justify-center">
            <PanelLeft className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="flex flex-row items-center justify-end py-[12px] px-[24px] bg-[#ffffff] border-b border-[#000000] h-[56px] shrink-0">
            <div className="flex flex-row items-center gap-[20px]">
              <HelpCircle className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <Bell className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <div className="w-[1px] h-[32px] bg-[#000000]/[0.09] rounded-full" />
              <div className="flex items-center justify-center w-[56px] h-[32px] cursor-pointer">
                <User className="w-[32px] h-[32px] text-[#b3d1ff]" />
              </div>
            </div>
          </header>

          {/* Scrollable page content */}
          <main className="flex-1 overflow-y-auto">
            {/* Top section — white bg with gradient */}
            <div
              className="flex flex-col items-center py-[48px] px-[32px] gap-[28px]"
            >
              <div className="flex flex-col gap-[32px] w-full max-w-[980px]">
                {/* Breadcrumb */}
                <div className="flex flex-row items-center gap-[4px]">
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-[4px] cursor-pointer hover:opacity-80"
                  >
                    <LayoutDashboard className="w-[14px] h-[14px] text-[#6e6e6e]" />
                    <span className="text-[12px] leading-[16.8px] text-[#6e6e6e]">Dashboard</span>
                  </button>
                  <ChevronRight className="w-[10px] h-[17px] text-[#6e6e6e]" />
                  <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Help &amp; Support</span>
                </div>

                {/* Title + search */}
                <div className="flex flex-col gap-[24px] w-full">
                  <div className="flex flex-col gap-[8px]">
                    <h1 className="text-[32px] font-bold leading-[38.4px] text-[#212121]">Hi Chris, how can we help you today?</h1>
                    <p className="text-[14px] leading-[21px] text-[#6e6e6e]">Search our knowledge base for answers to common questions</p>
                  </div>

                  {/* Search bar */}
                  <div className="w-full rounded-[8px]">
                    <div className="flex flex-row items-center px-[16px] py-[16px] gap-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000]">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Ask anything..."
                        className="flex-1 text-[16px] leading-[24px] text-[#8d8d8d] outline-none border-none bg-transparent font-[Noto_Sans] placeholder-[#8d8d8d]"
                      />
                      <button
                        onClick={() => {}}
                        className="cursor-pointer hover:opacity-80"
                      >
                        <Send className="w-[24px] h-[24px] text-[#005eb8]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom section — gradient bg */}
            <div
              className="flex flex-col items-center py-[48px] px-[32px] pb-[80px] gap-[28px]"
              style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
            >
              <div className="flex flex-col gap-[48px] w-full max-w-[980px]">

                {/* Topics section */}
                <div className="flex flex-col gap-[20px]">
                  <div className="flex flex-row items-center justify-between gap-[16px]">
                    <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Topics</span>
                  </div>

                  {/* Row 1: 3 cards */}
                  <div className="flex flex-row gap-[20px]">
                    {TOPICS.slice(0, 3).map(topic => (
                      <div
                        key={topic.title}
                        className="flex-1 flex flex-col p-[16px] gap-[24px] bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <div className="flex flex-col gap-[12px]">
                          <ChevronUp className="w-[24px] h-[24px] text-[#212121]" />
                          <div className="flex flex-col gap-[4px]">
                            <span className="text-[16px] font-medium leading-[24px] text-[#212121]">{topic.title}</span>
                            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">{topic.description}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Row 2: 2 cards */}
                  <div className="flex flex-row gap-[20px]">
                    {TOPICS.slice(3, 5).map(topic => (
                      <div
                        key={topic.title}
                        className="w-[313px] flex flex-col p-[16px] gap-[24px] bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <div className="flex flex-col gap-[12px]">
                          <ChevronUp className="w-[24px] h-[24px] text-[#212121]" />
                          <div className="flex flex-col gap-[4px]">
                            <span className="text-[16px] font-medium leading-[24px] text-[#212121]">{topic.title}</span>
                            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">{topic.description}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQ sections */}
                {FAQ_SECTIONS.map(sec => (
                  <div key={sec.section} className="flex flex-col gap-[24px]">
                    <div className="flex flex-row items-center justify-between gap-[16px]">
                      <span className="text-[18px] font-bold leading-[27px] text-[#212121]">{sec.section}</span>
                    </div>
                    <div className="flex flex-col gap-[24px]">
                      {sec.items.map((item, idx) => {
                        const key = `${sec.section}-${idx}`;
                        const isOpen = !!openItems[key];
                        const answer = ANSWERS[item];
                        return (
                          <div key={key} className="flex flex-col gap-[12px] w-full">
                            <button
                              onClick={() => toggleItem(key)}
                              className="flex flex-row items-center gap-[12px] w-full text-left cursor-pointer group"
                            >
                              <span className="flex-1 text-[16px] font-medium leading-[24px] text-[#212121] group-hover:text-[#005eb8] transition-colors">
                                {item}
                              </span>
                              {isOpen
                                ? <ChevronUp className="w-[24px] h-[24px] text-[#212121] shrink-0" />
                                : <ChevronDown className="w-[24px] h-[24px] text-[#212121] shrink-0" />
                              }
                            </button>
                            {isOpen && answer && (
                              <div className="pl-[0px] pr-[32px] pb-[4px]">
                                <p className="text-[14px] leading-[21px] text-[#6e6e6e]">{answer}</p>
                              </div>
                            )}
                            {/* Divider */}
                            <div className="w-full h-px bg-[#000000]/[0.08]" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Still have questions card */}
                <div className="flex flex-col p-[24px] gap-[24px] w-full bg-[#ffffff] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
                  <div className="flex flex-col gap-[12px] w-full">
                    <div className="flex flex-row items-center gap-[12px]">
                      <MessageSquare className="w-[24px] h-[24px] text-[#005eb8]" />
                      <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Still have questions?</span>
                    </div>
                    <p className="text-[14px] leading-[21px] text-[#6e6e6e] whitespace-pre-line">
                      {`Phone: (+65) 6222 7733  |  Email: contactus@uoi.com.sg  |  24Hr Emergency: (+65) 6222 7737
Office hours: Mon–Thu 8.45am–5.45pm, Fri 8.45am–4.45pm. Closed on weekends and public holidays.`}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8] w-full shrink-0">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">
          Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
        </span>
        <span className="text-[14px] leading-[21px] text-right text-[#ffffff]">All Rights Reserved.</span>
      </footer>
    </div>
  );
}
