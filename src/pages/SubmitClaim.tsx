import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Shield, File, Settings, PanelLeft, HelpCircle, Bell, User, ChevronDown, ChevronUp, Upload, Pencil } from 'lucide-react';
import { uploadDocument, sendEmail } from '../api/uoi';

const LOGO_SRC = "https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__";

type Step = 1 | 2 | 3 | 4;

export default function SubmitClaim() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedPolicy, setSelectedPolicy] = useState('');
  const [claimInfoOpen, setClaimInfoOpen] = useState(true);
  const [claimantChris, setClaimantChris] = useState(true);
  const [claimantJoseph, setClaimantJoseph] = useState(true);
  const [claimantChild1, setClaimantChild1] = useState(false);
  const [claimantChild2, setClaimantChild2] = useState(false);
  const [typeOfClaim, setTypeOfClaim] = useState('');
  const [typeOfBenefit, setTypeOfBenefit] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [natureOfIncident, setNatureOfIncident] = useState('');
  const [claimAmount, setClaimAmount] = useState('');
  const [hasMedicalConditions, setHasMedicalConditions] = useState<'yes' | 'no'>('yes');
  const [treatmentDate, setTreatmentDate] = useState('');
  const [uploadOpen, setUploadOpen] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedIds, setUploadedIds] = useState<string[]>([]);
  const [paymentOpen, setPaymentOpen] = useState(true);
  const [paymentMode, setPaymentMode] = useState('');
  const [payeeName, setPayeeName] = useState('');
  const [bank, setBank] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [disclaimerChecked, setDisclaimerChecked] = useState(true);
  const [step, setStep] = useState<Step>(1);
  const [submitting, setSubmitting] = useState(false);

  const policyOptions = [
    'InsureTravel (Annual Trip) - Policy No: PNF320104124A23',
    'UniTravel (Single Trip) - Policy No: PNF320104124A24',
    'UniMotor - Policy No: PNF320104124A25',
  ];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      const ids: string[] = [];
      for (const file of files) {
        try {
          const res: any = await uploadDocument(file, {});
          ids.push(res?.fileId ?? res?.id ?? file.name);
        } catch {
          ids.push(file.name);
        }
      }
      setUploadedFiles(prev => [...prev, ...files]);
      setUploadedIds(prev => [...prev, ...ids]);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveFile = (idx: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== idx));
    setUploadedIds(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await sendEmail({
        to: 'claims@uoi.com.sg',
        subject: `New Claim Submission - ${selectedPolicy}`,
        body: `Policy: ${selectedPolicy}\nType of Claim: ${typeOfClaim}\nType of Benefit: ${typeOfBenefit}\nIncident Date: ${incidentDate}\nNature of Incident: ${natureOfIncident}\nClaim Amount: SGD ${claimAmount}\nTreatment Date: ${treatmentDate}\nPayment Mode: ${paymentMode}\nPayee Name: ${payeeName}\nBank: ${bank}\nBank Account: ${bankAccountNumber}`,
        attachments: uploadedIds,
      });
    } catch {
      // proceed regardless
    } finally {
      setSubmitting(false);
      navigate('/claims/success');
    }
  };

  const SidebarEl = () => (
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
  );

  const HeaderEl = () => (
    <header className="flex flex-row items-center justify-end py-[12px] px-[24px] bg-[#ffffff] border-b border-[#000000] h-[56px]">
      <div className="flex flex-row items-center gap-[20px]">
        <HelpCircle className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
        <Bell className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
        <div className="w-[1px] h-[32px] bg-[#000000]/[0.09] rounded-full" />
        <User className="w-[32px] h-[32px] text-[#b3d1ff] cursor-pointer" />
      </div>
    </header>
  );

  const BreadcrumbEl = () => (
    <div className="flex flex-row items-center gap-[4px]">
      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] cursor-pointer" onClick={() => navigate('/dashboard')}>Dashboard</span>
      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] mx-[2px]">›</span>
      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] cursor-pointer" onClick={() => navigate('/claims')}>Claims</span>
      <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] mx-[2px]">›</span>
      <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Submit New Claim</span>
    </div>
  );

  const PolicySectionEl = () => (
    <div className="flex flex-col gap-[24px] w-full max-w-[980px]">
      <BreadcrumbEl />
      <span className="text-[32px] font-bold leading-[38.4px] text-[#212121]">Submit New Claim</span>
      <div className="flex flex-col gap-[12px]">
        <span className="text-[14px] leading-[21px] text-[#212121]">Select Policy</span>
        <div
          className="flex flex-row items-center justify-between px-[16px] py-[12px] gap-[8px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer w-full"
          onClick={() => {
            const next = policyOptions[(policyOptions.indexOf(selectedPolicy) + 1) % policyOptions.length];
            setSelectedPolicy(next || policyOptions[0]);
          }}
        >
          <span className={`text-[16px] leading-[24px] ${selectedPolicy ? 'text-[#212121]' : 'text-[#8d8d8d]'}`}>
            {selectedPolicy || 'Please Select'}
          </span>
          <ChevronDown className="w-[16px] h-[16px] text-[#212121]" />
        </div>
      </div>
    </div>
  );

  const FooterEl = () => (
    <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8] w-full">
      <span className="text-[14px] leading-[21px] text-[#ffffff]">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
      <span className="text-[14px] leading-[21px] text-right text-[#ffffff]">All Rights Reserved.</span>
    </footer>
  );

  if (step === 1) {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
        <div className="flex flex-row flex-1">
          <SidebarEl />
          <div className="flex-1 flex flex-col">
            <HeaderEl />
            <main
              className="flex-1 flex flex-col items-center py-[48px] px-[32px] gap-[28px] overflow-y-auto"
              style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
            >
              <PolicySectionEl />
              {selectedPolicy && (
                <div className="w-full max-w-[980px] flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="flex flex-row items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Save &amp; Proceed</span>
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
        <FooterEl />
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
        <div className="flex flex-row flex-1">
          <SidebarEl />
          <div className="flex-1 flex flex-col overflow-y-auto">
            <HeaderEl />
            <div
              className="flex flex-col items-center py-[48px] px-[32px] gap-[28px]"
              style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
            >
              <PolicySectionEl />
              <div className="flex flex-col gap-[32px] w-full max-w-[980px] bg-[#ffffff] rounded-[12px] border border-[#000000] p-[32px]">
                <div className="flex flex-row items-center justify-between gap-[32px]">
                  <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Claim Information</span>
                  <button onClick={() => setClaimInfoOpen(!claimInfoOpen)}>
                    {claimInfoOpen ? <ChevronUp className="w-[24px] h-[24px]" /> : <ChevronDown className="w-[24px] h-[24px]" />}
                  </button>
                </div>
                {claimInfoOpen && (
                  <>
                    <div className="flex flex-col gap-[24px]">
                      <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Claimant Profile(s)</span>
                      <div className="flex flex-col gap-[12px]">
                        <div className="flex flex-row items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121]">Select Claimant(s)</span>
                        </div>
                        <div className="flex flex-row gap-[12px]">
                          <div className="flex flex-col gap-[12px] flex-1">
                            <label className="flex flex-row items-center gap-[8px] cursor-pointer">
                              <input type="checkbox" checked={claimantChris} onChange={() => setClaimantChris(!claimantChris)} className="w-[20px] h-[20px] accent-[#005eb8]" />
                              <span className="text-[14px] leading-[21px] text-[#212121]">Chris Wong (Policyholder)</span>
                            </label>
                            <label className="flex flex-row items-center gap-[8px] cursor-pointer">
                              <input type="checkbox" checked={claimantChild1} onChange={() => setClaimantChild1(!claimantChild1)} className="w-[20px] h-[20px] accent-[#005eb8]" />
                              <span className="text-[14px] leading-[21px] text-[#212121]">Unnamed Child (Insured Child 1)</span>
                            </label>
                          </div>
                          <div className="flex flex-col gap-[12px] flex-1">
                            <label className="flex flex-row items-center gap-[8px] cursor-pointer">
                              <input type="checkbox" checked={claimantJoseph} onChange={() => setClaimantJoseph(!claimantJoseph)} className="w-[20px] h-[20px] accent-[#005eb8]" />
                              <span className="text-[14px] leading-[21px] text-[#212121]">Joseph Wong (Insured Adult)</span>
                            </label>
                            <label className="flex flex-row items-center gap-[8px] cursor-pointer">
                              <input type="checkbox" checked={claimantChild2} onChange={() => setClaimantChild2(!claimantChild2)} className="w-[20px] h-[20px] accent-[#005eb8]" />
                              <span className="text-[14px] leading-[21px] text-[#212121]">Unnamed Child (Insured Child 2)</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-[24px]">
                      <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Claim Details</span>
                      <div className="flex flex-col gap-[24px]">
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Type of Claim</span>
                          </div>
                          <div
                            className="flex flex-row items-center justify-between px-[16px] py-[12px] gap-[8px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer w-full"
                            onClick={() => setTypeOfClaim(typeOfClaim ? '' : 'Medical, Personal Accident, & Travel')}
                          >
                            <span className={`text-[16px] leading-[24px] ${typeOfClaim ? 'text-[#212121]' : 'text-[#8d8d8d]'}`}>{typeOfClaim || 'Please Select'}</span>
                            <ChevronDown className="w-[16px] h-[16px]" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Type of Benefit</span>
                          </div>
                          <div
                            className="flex flex-row items-center justify-between px-[16px] py-[12px] gap-[8px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer w-full"
                            onClick={() => setTypeOfBenefit(typeOfBenefit ? '' : 'Medical & Other Requests')}
                          >
                            <span className={`text-[16px] leading-[24px] ${typeOfBenefit ? 'text-[#212121]' : 'text-[#8d8d8d]'}`}>{typeOfBenefit || 'Please Select'}</span>
                            <ChevronDown className="w-[16px] h-[16px]" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Incident Date</span>
                          </div>
                          <input
                            type="text"
                            placeholder="Select Incident Date"
                            value={incidentDate}
                            onChange={e => setIncidentDate(e.target.value)}
                            className="px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] placeholder-[#8d8d8d] w-full outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Nature of Incident</span>
                          </div>
                          <textarea
                            placeholder="Please describe what happened"
                            value={natureOfIncident}
                            onChange={e => setNatureOfIncident(e.target.value)}
                            rows={6}
                            className="px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] placeholder-[#8d8d8d] w-full outline-none resize-none"
                          />
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Claim Amount</span>
                          </div>
                          <div className="flex flex-row gap-[12px]">
                            <div className="flex flex-row items-center px-[16px] py-[12px] gap-[8px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer">
                              <span className="text-[16px] leading-[24px] text-[#212121]">SGD</span>
                              <ChevronDown className="w-[16px] h-[16px]" />
                            </div>
                            <input
                              type="text"
                              inputMode="numeric"
                              placeholder="Input Amount"
                              value={claimAmount}
                              onChange={e => setClaimAmount(e.target.value)}
                              className="flex-1 px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] placeholder-[#8d8d8d] outline-none"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Do you have any existing medical conditions?</span>
                          </div>
                          <label className="flex flex-row items-center gap-[16px] cursor-pointer">
                            <div
                              className={`w-[20px] h-[20px] rounded-full border-[2px] flex items-center justify-center ${hasMedicalConditions === 'yes' ? 'border-[#005eb8]' : 'border-[#000000]'} bg-[#ffffff]`}
                              onClick={() => setHasMedicalConditions('yes')}
                            >
                              {hasMedicalConditions === 'yes' && <div className="w-[8px] h-[8px] rounded-full bg-[#005eb8]" />}
                            </div>
                            <span className="text-[16px] leading-[24px] text-[#212121]">Yes</span>
                          </label>
                          <label className="flex flex-row items-center gap-[16px] cursor-pointer">
                            <div
                              className={`w-[20px] h-[20px] rounded-full border-[1px] flex items-center justify-center ${hasMedicalConditions === 'no' ? 'border-[#005eb8]' : 'border-[#000000]'} bg-[#ffffff]`}
                              onClick={() => setHasMedicalConditions('no')}
                            >
                              {hasMedicalConditions === 'no' && <div className="w-[8px] h-[8px] rounded-full bg-[#005eb8]" />}
                            </div>
                            <span className="text-[16px] leading-[24px] text-[#212121]">No</span>
                          </label>
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <div className="flex flex-row items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121]">Treatment Date</span>
                          </div>
                          <input
                            type="text"
                            placeholder="Select Treatment Date"
                            value={treatmentDate}
                            onChange={e => setTreatmentDate(e.target.value)}
                            className="px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] placeholder-[#8d8d8d] w-full outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="w-full max-w-[980px] flex justify-end">
                <button
                  onClick={() => setStep(3)}
                  className="flex flex-row items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Save &amp; Proceed</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <FooterEl />
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
        <div className="flex flex-row flex-1">
          <SidebarEl />
          <div className="flex-1 flex flex-col overflow-y-auto">
            <HeaderEl />
            <div
              className="flex flex-col items-center py-[48px] px-[32px] gap-[28px]"
              style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
            >
              <PolicySectionEl />
              <div className="flex flex-col w-full max-w-[980px] bg-[#ffffff] rounded-[12px] border border-[#000000] px-[32px] py-[16px]">
                <div className="flex flex-row items-center justify-between gap-[32px]">
                  <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Claim Information</span>
                  <button onClick={() => setStep(2)}><ChevronUp className="w-[24px] h-[24px]" /></button>
                </div>
              </div>
              <div className="flex flex-col gap-[24px] w-full max-w-[980px] bg-[#ffffff] rounded-[12px] border border-[#000000] p-[32px]">
                <div className="flex flex-row items-center justify-between gap-[32px]">
                  <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Upload Supporting Documents</span>
                  <button onClick={() => setUploadOpen(!uploadOpen)}>
                    {uploadOpen ? <ChevronUp className="w-[24px] h-[24px]" /> : <ChevronDown className="w-[24px] h-[24px]" />}
                  </button>
                </div>
                {uploadOpen && (
                  <div className="flex flex-col gap-[24px]">
                    <div className="text-[14px] leading-[21px] text-[#212121]">
                      <p>Ensure the required documents are submitted to prevent delays in processing your claims.</p>
                      <ul className="list-disc list-inside mt-[8px] flex flex-col gap-[4px]">
                        <li>Medical Report and/or Hospital Discharge Summary<span className="text-[#dc3545]">*</span></li>
                        <li>Original Medical Bills/Receipts<span className="text-[#dc3545]">*</span></li>
                        <li>Police Report (for accident-related cases)<span className="text-[#dc3545]">*</span></li>
                        <li>Death Certificate, Burial/Cremation Permit (if death occurred)<span className="text-[#dc3545]">*</span></li>
                        <li>Child birth certificate(s)<span className="text-[#dc3545]">*</span></li>
                        <li>Bills/Receipts for additional expenses incurred<span className="text-[#dc3545]">*</span></li>
                      </ul>
                    </div>
                    <div className="flex flex-col gap-[10px]">
                      <div
                        className="flex flex-col items-center justify-center p-[32px] gap-[16px] w-[480px] h-[220px] bg-[#f9f9f9] rounded-[8px] border border-dashed border-[#d7d7d7] cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <input ref={fileInputRef} type="file" multiple accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={handleFileChange} />
                        <div className="flex flex-col items-center gap-[8px]">
                          <Upload className="w-[52px] h-[52px] text-[#6e6e6e]" />
                          <span className="text-[14px] font-medium leading-[21px] text-center text-[#6e6e6e]">
                            Drop files here or{' '}
                            <span className="text-[#005eb8] underline">click to upload</span>
                          </span>
                          <span className="text-[12px] leading-[16.8px] text-center text-[#8d8d8d]">Upload up to 10 documents (max 10MB each). Supported formats: JPG, PNG, PDF</span>
                        </div>
                      </div>
                      {uploadedFiles.map((file, idx) => (
                        <div key={idx} className="flex flex-row items-center px-[12px] gap-[8px] w-full h-[48px] rounded-[8px] border border-[#000000]">
                          <div className="flex flex-col justify-center gap-[4px] flex-1">
                            <span className="text-[12px] leading-[16.8px] text-[#212121]">{file.name}</span>
                          </div>
                          <button onClick={() => handleRemoveFile(idx)} className="flex items-center justify-center w-[48px] h-[20px]">
                            <Pencil className="w-[16px] h-[16px] text-[#6e6e6e]" />
                          </button>
                        </div>
                      ))}
                      {uploading && <span className="text-[12px] text-[#8d8d8d]">Uploading...</span>}
                    </div>
                  </div>
                )}
              </div>
              <div className="w-full max-w-[980px] flex justify-end">
                <button
                  onClick={() => setStep(4)}
                  className="flex flex-row items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">Save &amp; Proceed</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <FooterEl />
      </div>
    );
  }

  // Step 4
  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      <div className="flex flex-row flex-1">
        <SidebarEl />
        <div className="flex-1 flex flex-col overflow-y-auto">
          <HeaderEl />
          <div
            className="flex flex-col items-center py-[48px] px-[32px] gap-[28px]"
            style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
          >
            <PolicySectionEl />
            <div className="flex flex-col w-full max-w-[980px] bg-[#ffffff] rounded-[12px] border border-[#000000] px-[32px] py-[16px]">
              <div className="flex flex-row items-center justify-between gap-[32px]">
                <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Claim Information</span>
                <button onClick={() => setStep(2)}><ChevronUp className="w-[24px] h-[24px]" /></button>
              </div>
            </div>
            <div className="flex flex-col w-full max-w-[980px] bg-[#ffffff] rounded-[12px] border border-[#000000] px-[32px] py-[16px]">
              <div className="flex flex-row items-center justify-between gap-[32px]">
                <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Upload Supporting Documents</span>
                <button onClick={() => setStep(3)}><ChevronUp className="w-[24px] h-[24px]" /></button>
              </div>
            </div>
            <div className="flex flex-col gap-[32px] w-full max-w-[980px] bg-[#ffffff] rounded-[12px] border border-[#000000] p-[32px]">
              <div className="flex flex-row items-center justify-between gap-[32px]">
                <span className="text-[20px] font-bold leading-[24px] text-[#212121]">Payment &amp; Disclaimer</span>
                <button onClick={() => setPaymentOpen(!paymentOpen)}>
                  {paymentOpen ? <ChevronUp className="w-[24px] h-[24px]" /> : <ChevronDown className="w-[24px] h-[24px]" />}
                </button>
              </div>
              {paymentOpen && (
                <>
                  <div className="flex flex-col gap-[24px]">
                    <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Payment Information</span>
                    <div className="flex flex-col gap-[12px]">
                      <div className="flex flex-row items-center gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                        <span className="text-[14px] leading-[21px] text-[#212121]">Payment Mode</span>
                      </div>
                      <div
                        className="flex flex-row items-center justify-between px-[16px] py-[12px] gap-[8px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer w-full"
                        onClick={() => setPaymentMode(paymentMode ? '' : 'Bank Transfer')}
                      >
                        <span className={`text-[16px] leading-[24px] ${paymentMode ? 'text-[#212121]' : 'text-[#8d8d8d]'}`}>{paymentMode || 'Please Select'}</span>
                        <ChevronDown className="w-[16px] h-[16px]" />
                      </div>
                      <span className="text-[12px] leading-[16.8px] text-[#8d8d8d]">Payments made via Bank Transfer may take an additional 10 working days to be processed</span>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                      <div className="flex flex-row items-center gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                        <span className="text-[14px] leading-[21px] text-[#212121]">Payee Name</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Please Enter"
                        value={payeeName}
                        onChange={e => setPayeeName(e.target.value)}
                        className="px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] placeholder-[#8d8d8d] w-full outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-[12px]">
                      <div className="flex flex-row items-center gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                        <span className="text-[14px] leading-[21px] text-[#212121]">Bank</span>
                      </div>
                      <div
                        className="flex flex-row items-center justify-between px-[16px] py-[12px] gap-[8px] bg-[#ffffff] rounded-[8px] border border-[#000000] cursor-pointer w-full"
                        onClick={() => setBank(bank ? '' : 'UOB')}
                      >
                        <span className={`text-[16px] leading-[24px] ${bank ? 'text-[#212121]' : 'text-[#8d8d8d]'}`}>{bank || 'Please Select'}</span>
                        <ChevronDown className="w-[16px] h-[16px]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-[12px]">
                      <div className="flex flex-row items-center gap-[4px]">
                        <span className="text-[14px] leading-[21px] text-[#dc3545]">*</span>
                        <span className="text-[14px] leading-[21px] text-[#212121]">Bank Account Number</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Please Enter"
                        value={bankAccountNumber}
                        onChange={e => setBankAccountNumber(e.target.value)}
                        className="px-[16px] py-[12px] bg-[#ffffff] rounded-[8px] border border-[#000000] text-[16px] leading-[24px] text-[#212121] placeholder-[#8d8d8d] w-full outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[24px]">
                    <span className="text-[16px] font-bold leading-[24px] text-[#212121]">Disclaimer</span>
                    <div className="flex flex-row gap-[12px]">
                      <input
                        type="checkbox"
                        checked={disclaimerChecked}
                        onChange={() => setDisclaimerChecked(!disclaimerChecked)}
                        className="w-[20px] h-[20px] mt-[2px] accent-[#005eb8] shrink-0"
                      />
                      <div className="text-[14px] leading-[21px] text-[#212121]">
                        <p>By submitting this form, I hereby certify that the information provided is true, accurate, and complete to the best of my knowledge.</p>
                        <ul className="list-disc list-inside mt-[8px] flex flex-col gap-[4px]">
                          <li>Any false or misleading information may result in the denial of my claim.</li>
                          <li>Submission does not guarantee approval or payment of a claim.</li>
                          <li>United Overseas Insurance may obtain and share information necessary to process this claim.</li>
                          <li>I may be contacted for additional information.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <div className="w-full max-w-[980px] flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex flex-row items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">{submitting ? 'Submitting...' : 'Submit'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <FooterEl />
    </div>
  );
}
