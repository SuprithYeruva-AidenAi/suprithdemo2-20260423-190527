import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Shield, File, Settings, PanelLeft, HelpCircle, Bell, User } from 'lucide-react';

const LOGO_SRC = "https://s3-alpha-sig.figma.com/img/26ec/3ab4/0588c7482da725dcdeb68b2897f9bde2?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ShoM0pDLFtIglvPWeRLcrNHkP-8DajZ~UfTydATZnIyvxRx0Q8vNaKu-xBitsol0veqqwq1r4p1azXwhatXwj7sKArxvuNthVWmFirx22koohe8997mFNM6GF2P9FJZQ6hnguVRCcCTWizRFgiWWnqabTviIJl1EuaMxA65dwinn4u47OVQuKOW4HPfBJ49i-x-lqHrsAbGLy9XfBAQqpYzMCSsmnWFH-jgrpSRysU3HqoilRLqyQb6LtiIX7mix4qKeTiJI50ywXWQYf5zHXGyqc7Ry5JQaJUdS88v~1e1Kd-i6t7RipipnfhyJG71UbhW-m-9vh~8Pv9t2nKWPxg__";

const CATEGORIES = ['All', 'Dining', 'Lifestyle', 'Service', 'Travel'];

const CARDS = [
  {
    id: 1,
    image: "https://s3-alpha-sig.figma.com/img/3ccc/e6dc/76312628f87fe4b2face85c5785f97c9?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GhaZPejTzke73Bac0TcIa9Ka8QfE1svJkJKAmX9vBmxuxClyX5GI605d2rWLR02X70oJAWg~aalQBukfGG7TAupVf84tGtC8uA3mFFdtu~CpDDoZ5Mds6AJuHjxSvF-aAU2s7q9cTSrC7J-hZ9Lud0ik~M9Kpl7AGE1nll7LSB0tXKhuyDrgHoQ0POfuhs766Iv7Bf6dFmdIQXNB0fDua5xyOuI7jUYQu3LyrFBt8--0QBFEi9TMQpLiszMlxmo2MYx7TnEVa7aAalfEuO81Uc9UoOQDZuS3jxs1umlWslzCFI32G7Z5NDCj5UhTMnQSRhIxjPOtQ9S6PftVMJW03g__",
    logo: "https://s3-alpha-sig.figma.com/img/86bf/5a50/b8f3a3749921a7a5868d0591a840460d?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=roDYZCuP6L95dqOCJWUcchZ3j2HP8gd~x9MbTBJCHBULbSAd3GRACaGNZVY5f2SBbAQ5~gPFsFBMqRfz~Wmpxl7Zza0ZpLgIX5D-zdEe1BVX7EPzQXCMs26Afyrz1A-k0-TDwjDGZZsfftsUINAIE~iOkoXjGMtgScU6xOOTHNW~JL6Ip4AgOGfElYKGOeHY--5sMXi6qw~KPrMS8JG~FYUqwiIZlSpEeul~A~FGVIiHHqBOi~ZO-i0OUtklAkZsjLb3iBV~NtHCeWGa6G4zy2x6cPzDyTRqHozLZSh05vQYxseV-o361MFESUfScUeQMPNGr5tIyjDkLY-BvqOaSA__",
    title: "10% off KITH by Casa Products",
    description: "Enter promo code UOIKITH10 at checkout on www.kith.sg to enjoy the offer.",
    buttonText: "Shop Now",
    category: 'Lifestyle',
  },
  {
    id: 2,
    image: "https://s3-alpha-sig.figma.com/img/85ca/0b3b/5576e86be97d861823edf673af1c11f8?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=a6Q-4PS8zNmSpAlOSoIJckd-Mt0qPamBFfQwVawVB17k1R2k9ZcuGq~PaW-ZT2ay39Qh8WjdKmxuuBYNPbv5lOgShBkXaAcv3ruXC9eMwKH9PX9v3fCc5~zoDXLOYJqxtDA5bhwtsvSPYkBzux3Zfy~SMuQp2xHuTup6mt6YBAU1v0fsvO~oTQz0m4ZSCJauehADpfMW1t~SGV9iRdMU9FyYMBzG6FSD0sQwyGelAAtRYF036ATKHMGRAGK-pCF1cZ51tzAsQ8QNn6bRnPHXXqc1inCVU4sS6iajgHw0dF1~ZtExq32bAJ-BvfBu3EMwZhHmbuih0NRGLGfmCXciyw__",
    logo: "https://s3-alpha-sig.figma.com/img/0a97/bee0/ba771711c17f9b573620e9c39ee75371?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=AaIqBKwZJBxD-AYIr1D7d-Z-tU9A4QIBUyszzsTsVZizP~YcsLXaaYNg7RPa9KLFNbjlb6o1dlvRj4xnQvG8VIKpThOeQx1BpwcAA6dnnXi0Fy82kW4OkQPf4vdo8UU01vpg50tFd85zpcPGfYitrrXI7qRctA0f0cGceOhaYnBVVrLP2ALIEMUQ8otnv7v6hkXG7O~wtmP982yugkwlmjf0eSf155azufB4AmbUPrl8q1Jd6XRkHBCXFNmg03L7jtWSwFvpFl4gk2rNCoyQHU50~aWwtJmn0WqoGC-SyEjL6AMcU6FbN-OGFnwCFjfeKR76n2hGjcKMRC2-r0phng__",
    title: "10% off Cat & the Fiddle Cakes",
    description: "Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle to enjoy the offer.",
    buttonText: "Shop Now",
    category: 'Dining',
  },
  {
    id: 3,
    image: "https://s3-alpha-sig.figma.com/img/8287/f018/93dadb02e8922d16e90a39a645f04366?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FvBJcOyMPYJHiTC4X9l8Vkx13O3GdrJe7wpaabFamd~EcJzIoVR3jvqG2QnO98WXacHJpRnCEAR9wgS5aRkeBPplVEFH9F6t2AS56pHoZxV498Os0MDS0UrLQaG-4rGLR7p2LOOQ4EEXMvv09A6st8XqSQMUGZSuV1J8vH27mPhK6-udbegy~TWKGmOZ7VDiVZgGVt9isDg7u5LTihrUGxbcKtABoSkFE0CaO36TjvHaRRwbgMesxCzovYOA~~utbTHg1RZiBZqTUFxDDUgxybvkMNkYLCoH9~uQGrAS~8fPPx-ljm8iDmFwEdLR-L0rzG-u-lR9g0HBGraZdeAajA__",
    logo: "https://s3-alpha-sig.figma.com/img/3aa6/8189/82dafd597dffb5e00a3a6d89d162beec?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=TOw1O9cQBy-MGUjIPJVPwkDsmgJIL4PN5crLB9WM5I73zJiYN1UpUItZE1A6iz9GEBi-E6tJjUDsrH4nAjaRlDbhKLQ7lENfpvExbfAW6nlRTMUyJscu5BqxVgmO1bSq1xhwnJqwxKZSWwKspmbPRjudGhOnEL3qq4YTvu9CygBP~P8nUDXRTFj2a0LBGNoig~VmfFFxZzTVpkgAP0SqKBi4cI-fKJQOspOmYGSqozxVqXI66MvEFy4~dbIoCUOV68OvGqYh4yoploGPlWvii7by00kY6JHa3c~PaAWEMihmm2S9InzyDdfq7y0~-zJqdGjbe-qHdeqW-Iq6-kRMEg__",
    title: "$5 Credit Reward for HEYMAX New User Sign Up ",
    description: "Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.",
    buttonText: "Sign Up",
    category: 'Service',
  },
  {
    id: 4,
    image: "https://s3-alpha-sig.figma.com/img/c9b4/dc58/3fb5be82ee7981ced52cd5ccd244b6d1?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=nd42Dp6Fe8QuJ1di7lJLG2S6Xr7NoRO6Ak2mV-e687Ce~jUG3qz0STVwJ6Y9f01q-IXfp7X1FOuKhPx7oAgLD-O8n4yuLOM~uD~MApWmd-Hl7lYxLjHHtpQ5Iz8zRNaUbAaNuGnlX37nst3tiwvbO9ZWrxClldjL6f5F9LsTOqXF~xF8HuAiaYmn0gq6PsxZlOSjv7c49pbIm8bGko1pWeBhe1Imujo7CoIv6C78Ay3aWr-b0Gk~BoZ9X~tCboxXv-ToXAYDK38FAVr9SmGLky8EnPRZ1HKk0i~r7wlJ2QDfJbHL7-9hAG6VlPbm4D4OESbACxNwGo5qYL-83RrkkQ__",
    logo: "https://s3-alpha-sig.figma.com/img/dac8/03e3/2c32d67e08e0352ba10a7db6e21bd474?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=pbPeT76JKgUFKCcHA7sNd9HqVjBx1bKBhksBCZZY1jRa28Adb6~KoMQY-Jbl2PhTDGPoLMku2m2OV~PwByuvqvaZoZvL9OLqdHBLBJ7X2pHt~a3873zeXd8qhxODOk3wbwLAv7N26gGTWZQJfCALW4hty0rRCq5Vaecmr24C8beNmIwPL1glUHEa2KenZ5xsP-QsezQP2f-MvEllEi4HMhCFH5Oh~O9MorJcuTZa-idjRdCMcIQeiNRfG4S9MiVAGint4m2wBqRfgliitJFA6zJwWrJRzNgOX3C82RpsSiBMXI1H3q~IaNqAjhEWK~314QGtIWm0pV4EO1iImqV5FA__",
    title: "10% off Mr. Bucket Chocolaterie (min S$50 spend)",
    description: "Enter promo code UOIMRBUCKET10 at checkout on www.mrbucket.sg to enjoy.",
    buttonText: "Shop Now",
    category: 'Dining',
  },
  {
    id: 5,
    image: "https://s3-alpha-sig.figma.com/img/01af/3044/0309adbe81625e97d1dad8cebf43fb7f?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=efIF8iGRBlbsc1c5oP8aBvjeb7FS2Kd1lG7itzVBMRmRf4DHs2Z~uYUoiqQYRxDASOAn8B-smWAyzJoxBHiOiohhYqQ4tTkIO~zyHUNWowMr6gutnlHqNWi2~aSVtldBG2bE5Vf0FzsRhsAbbU818QUtqGF5aTBv3vUg38Rso3L3SxbviVZ8vRS4rQ-5YOMH1JIvO7CiCSlU2z6szMJ7uR9jMHqeGMYS~SML3eYSTAWSuw4TGjSr9W69t29A7ZKcaq~JGMyuz8BzaCKIcDLI1tJzQRwz0Bv5g5BhVjzv7dYBzDPE-dKK666A3RPtc-zi0zRydE~-3b17UAn3A403Hg__",
    logo: "https://s3-alpha-sig.figma.com/img/1799/074a/236bd4e919038b887277689150cfaa61?Expires=1777852800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=nW1lVZbp5jA9cBbuw8v~EtuUGPRrw8K5g~~sAA9VNFHENrDXcVj8Rt2gBUfwLF8PKjZg2cn2AkvuyLzwt4nRTd~MRBvgO49LlrVxontJQlgzOAay-5IIbRuAX9TWl44NB30FfoN9CLXp6tM~2LAA~Dh55ksVRG9E9rO0m3LE93GArnMJK7L-yUQgkvNjsmi49kkOaQvFcMUtBsMMo~C7inCiEF8ajQ3vi5PtH~85k6iAqdB2FVEOb1aV~6H1gLLjWbqVHdm43NEQFFXNOrjBD0TCpK5k6ujHoh~TXPJilUT-9ZFd6bZFO0ZOpGtctRcP5jeR7GvVFmDzIDmx74RnsA__",
    title: "Complimentary Wellness Talk by Health Collective",
    description: "Enjoy a complimentary wellness talk (worth $80), limited slots available for UOI customers.",
    buttonText: "View Now",
    category: 'Lifestyle',
  },
];

export default function Rewards() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? CARDS
    : CARDS.filter(c => c.category === activeCategory);

  // Split into rows of 3
  const rows: typeof CARDS[] = [];
  for (let i = 0; i < filtered.length; i += 3) {
    rows.push(filtered.slice(i, i + 3));
  }

  return (
    <div className="min-h-screen w-full flex flex-col font-[Noto_Sans]">
      <div className="flex flex-row flex-1">
        {/* Sidebar */}
        <aside className="w-[240px] min-h-screen flex flex-col justify-between py-[24px] px-[16px] bg-[#ffffff] border-r border-[#000000] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] shrink-0">
          <div className="flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[10px]">
              <img src={LOGO_SRC} alt="UOI Logo" className="w-[100px] h-[51px] object-contain" />
            </div>
            <nav className="flex flex-col gap-[12px]">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer w-full text-left"
              >
                <Home className="w-[24px] h-[24px] text-[#212121]" />
                <span className="text-[16px] leading-[24px] text-[#212121]">Dashboard</span>
              </button>
              <button
                onClick={() => navigate('/policies')}
                className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer w-full text-left"
              >
                <Shield className="w-[24px] h-[24px] text-[#212121]" />
                <span className="text-[16px] leading-[24px] text-[#212121]">Policies</span>
              </button>
              <button
                onClick={() => navigate('/claims')}
                className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] hover:bg-[#f5f5f5] cursor-pointer w-full text-left"
              >
                <File className="w-[24px] h-[24px] text-[#212121]" />
                <span className="text-[16px] leading-[24px] text-[#212121]">Claims</span>
              </button>
              <button
                className="flex flex-row items-center gap-[12px] py-[10px] px-[12px] rounded-[8px] cursor-pointer w-full text-left"
                style={{ background: 'linear-gradient(to right, rgba(0,94,184,0.10) 1%, rgba(92,85,235,0.10) 100%)' }}
              >
                <Settings className="w-[24px] h-[24px] text-[#005eb8]" />
                <span className="text-[16px] font-medium leading-[24px] text-[#005eb8]">Rewards</span>
              </button>
            </nav>
          </div>
          <div className="flex flex-row justify-end items-center gap-[12px]">
            <PanelLeft className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <header className="flex flex-row items-center justify-end py-[12px] px-[24px] bg-[#ffffff] border-b border-[#000000] h-[56px]">
            <div className="flex flex-row items-center gap-[20px]">
              <HelpCircle className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <Bell className="w-[24px] h-[24px] text-[#212121] cursor-pointer" />
              <div className="w-[1px] h-[32px] bg-[#000000]/[0.09] rounded-full" />
              <User className="w-[32px] h-[32px] text-[#b3d1ff] cursor-pointer" />
            </div>
          </header>

          {/* Page content */}
          <main
            className="flex-1 flex flex-col items-center py-[48px] px-[32px] pb-[100px] gap-[28px] overflow-y-auto"
            style={{ background: 'linear-gradient(to bottom, rgba(0,94,184,0.07) 0%, rgba(92,85,235,0.07) 73%), #ffffff' }}
          >
            <div className="flex flex-col gap-[32px] w-full max-w-[980px]">
              {/* Breadcrumb */}
              <div className="flex flex-row items-center gap-[4px]">
                <span
                  className="text-[12px] leading-[16.8px] text-[#6e6e6e] cursor-pointer hover:underline"
                  onClick={() => navigate('/dashboard')}
                >
                  Dashboard
                </span>
                <span className="text-[12px] leading-[16.8px] text-[#6e6e6e] mx-[2px]">›</span>
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Rewards</span>
              </div>

              {/* Title */}
              <div className="flex flex-row items-center gap-[12px]">
                <div className="flex flex-col gap-[12px] flex-1">
                  <span className="text-[32px] font-bold leading-[38.4px] text-[#212121]">Rewards</span>
                </div>
              </div>

              {/* Category pills */}
              <div className="flex flex-row gap-[12px] flex-wrap">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`flex flex-row items-center justify-center px-[20px] py-[8px] gap-[10px] rounded-[24px] cursor-pointer transition-colors ${
                      activeCategory === cat
                        ? 'bg-[#005eb8] text-[#ffffff]'
                        : 'bg-[#ffffff] text-[#6e6e6e] border border-[#000000]'
                    }`}
                  >
                    <span className={`text-[14px] leading-[21px] text-center font-medium`}>
                      {cat}
                    </span>
                  </button>
                ))}
              </div>

              {/* Cards grid — rows of up to 3 */}
              <div className="flex flex-col gap-[20px]">
                {rows.map((row, rowIdx) => (
                  <div key={rowIdx} className="flex flex-row gap-[20px]">
                    {row.map(card => (
                      <div
                        key={card.id}
                        className="flex flex-col w-[313px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] rounded-[8px] overflow-hidden"
                      >
                        {/* Card image */}
                        <div className="relative w-[313px] h-[176px] shrink-0">
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover rounded-tl-[8px] rounded-tr-[8px]"
                          />
                          {/* Logo overlay — bottom-left circle */}
                          <img
                            src={card.logo}
                            alt="brand logo"
                            className="absolute bottom-[-26px] left-[16px] w-[52px] h-[52px] rounded-full object-cover border-2 border-white shadow-sm"
                          />
                        </div>

                        {/* Card body */}
                        <div
                          className="flex flex-col justify-between flex-1 px-[16px] pt-[40px] pb-[16px] gap-[24px] bg-[#ffffff] rounded-bl-[8px] rounded-br-[8px]"
                        >
                          <div className="flex flex-col gap-[12px]">
                            <span className="text-[16px] font-medium leading-[24px] text-[#212121]">
                              {card.title}
                            </span>
                            <span className="text-[14px] leading-[21px] text-[#6e6e6e]">
                              {card.description}
                            </span>
                          </div>
                          <button
                            className="flex flex-row items-center justify-center px-[16px] py-[12px] gap-[10px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity self-start"
                            onClick={() => {}}
                          >
                            <span className="text-[16px] font-medium leading-[24px] text-[#ffffff]">
                              {card.buttonText}
                            </span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="flex flex-row items-center justify-between px-[24px] py-[16px] bg-[#005eb8] w-full">
        <span className="text-[14px] leading-[21px] text-[#ffffff]">
          Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
        </span>
        <span className="text-[14px] leading-[21px] text-right text-[#ffffff]">All Rights Reserved.</span>
      </footer>
    </div>
  );
}
