import { useEffect, useRef, useState, type RefObject } from "react";

const NAV_LINKS = [
  { label: "MY WORK", href: "#work" },
  { label: "IMPACT", href: "#impact" },
  { label: "ABOUT", href: "#about" },
];

const IMPACT_STATS = [
  { value: 19, suffix: "%", label: "DEPOSIT CONVERSION" },
  { value: -63, suffix: "%", label: "DEPOSIT ERRORS" },
  { value: 50, suffix: "%", label: "NEW USER ACQUISITION" },
  { value: -24, suffix: "%", label: "DEPOSIT TIME ON TASK" },
  { value: 11, suffix: "%", label: "KYC SUCCESS RATE" },
  { value: 13, suffix: "", prefix: "x", label: "BETTER FRAUD DETECTION" },
];

const PROJECTS = [
  {
    title: "Turning a dead end into a next step.",
    thumbnail: "/bank-redirect-case-study/Thumbnail.png",
    modalImages: [
      "/bank-redirect-case-study/Container.png",
      "/bank-redirect-case-study/Section-1.png",
      "/bank-redirect-case-study/Section-2.png",
      "/bank-redirect-case-study/Section-3.png",
      "/bank-redirect-case-study/Section-4.png",
      "/bank-redirect-case-study/Section-5.png",
      "/bank-redirect-case-study/Section-6.png",
      "/bank-redirect-case-study/Section-7.png",
      "/bank-redirect-case-study/Section-8.png",
    ]
  },
  {
    title: "Designing around user expectations, not assumptions.",
    thumbnail: "/id-deposit-case-study/Thumbnail.png",
    modalImages: [
      "/id-deposit-case-study/Container.png",
      "/id-deposit-case-study/Section.png",
      "/id-deposit-case-study/Section-1.png",
      "/id-deposit-case-study/Section-2.png",
      "/id-deposit-case-study/Section-3.png",
      "/id-deposit-case-study/Section-4.png",
    ]
  },
  {
    title: "Turning deposit friction into a better experience.",
    thumbnail: "/irt-deposit-flow-case-study/Thumbnail.png",
    modalImages: [
      "/irt-deposit-flow-case-study/1.png",
      "/irt-deposit-flow-case-study/2.png",
      "/irt-deposit-flow-case-study/3.png",
      "/irt-deposit-flow-case-study/4.png",
      "/irt-deposit-flow-case-study/5.png",
      "/irt-deposit-flow-case-study/6.png",
      "/irt-deposit-flow-case-study/7.png",
      "/irt-deposit-flow-case-study/8.png",
      "/irt-deposit-flow-case-study/9.png",
    ]
  },
  {
    title: "Making a good product idea work better.",
    thumbnail: "/crypto-time-travel-case-study/Thumbnail.png",
    modalImages: [
      "/crypto-time-travel-case-study/1.png",
      "/crypto-time-travel-case-study/2.png",
      "/crypto-time-travel-case-study/3.png",
      "/crypto-time-travel-case-study/4.png",
      "/crypto-time-travel-case-study/5.png",
      "/crypto-time-travel-case-study/6.png",
      "/crypto-time-travel-case-study/7.png",
      "/crypto-time-travel-case-study/8.png",
      "/crypto-time-travel-case-study/9.png",
    ]
  },
];

function useScrollFadeIn(threshold = 0.1) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const currentElement = domRef.current;
    if (!currentElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(currentElement);
        }
      },
      { threshold }
    );

    observer.observe(currentElement);
    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, [threshold]);

  return { domRef, isVisible };
}

function useScrollspy(ids: string[]) {
  const [activeId, setActiveId] = useState<string>("");
  const isClickScrolling = useRef(false);
  const scrollTimeout = useRef<number | null>(null);
  const idsString = ids.join(",");

  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return;

      const idArray = idsString.split(",");
      let currentId = idArray[0];
      const triggerLine = 250; 

      for (const id of idArray) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            currentId = id;
          }
        }
      }

      setActiveId(currentId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [idsString]);

  const setManualActiveId = (id: string) => {
    setActiveId(id);
    isClickScrolling.current = true;
    
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    
    scrollTimeout.current = window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 1000);
  };

  return { activeId, setManualActiveId };
}

function useCounterAnimation(targetRef: RefObject<Element | null>) {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [targetRef]);
  return started;
}

function AnimatedCounter({ target, suffix, prefix }: { target: number; suffix: string; prefix?: string }) {
  const isNegative = target < 0;
  const absTarget = Math.abs(target);
  const [count, setCount] = useState(0);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const started = useCounterAnimation(sectionRef);

  useEffect(() => {
    if (!started) return;
    let frame: number;
    const duration = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * absTarget));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, absTarget]);

  let displaySign = "+";
  if (isNegative) {
    displaySign = "-";
  } else if (prefix) {
    displaySign = prefix;
  }

  return (
    <div ref={sectionRef} className="flex gap-2 items-end">
      <div className="min-w-5 md:min-w-6 flex justify-center items-center">
        <p className="font-bold text-accent text-3xl md:text-4xl leading-none">{displaySign}</p>
      </div>
      <p className="font-bold leading-none tracking-tight whitespace-nowrap text-[#181818]"
        style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(32px, 4vw, 32px)", letterSpacing: "-1.04px" }}>
        {count}{suffix}
      </p>
    </div>
  );
}

// کامپوننت موشن‌دار هیرو (جایگزین عکس قبلی)
function HeroMotion() {
  return (
    <div className="w-full h-full min-h-[450px] lg:min-h-full bg-[#EBE7DF] flex items-center justify-center relative overflow-hidden p-8 md:p-16 border-l border-[#181818]/10">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#181818_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="w-full max-w-sm bg-[#181818] text-[#f5f3ee] p-8 flex flex-col justify-between shadow-2xl relative z-10 animate-fade-in">
        <div className="flex justify-between items-center mb-12">
          <span className="text-xs tracking-widest text-accent uppercase font-mono">Impact Metric</span>
          <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#f5f3ee]" style={{ fontFamily: "Montserrat, sans-serif" }}>
            +42%
          </h3>
          <p className="text-sm md:text-base text-[#bebcb8] font-light leading-relaxed" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Conversion & User Retention Growth in Fintech Platform.
          </p>
        </div>

        <div className="mt-8 pt-4 border-t border-[#f5f3ee]/10 flex justify-between items-center text-xs text-[#bebcb8] font-mono">
          <span>STATUS: LIVE</span>
          <span className="text-accent">DATA-DRIVEN</span>
        </div>
      </div>
    </div>
  );
}

function CaseStudyCard({ project, onClick }: { project: typeof PROJECTS[0]; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      className="flex flex-col gap-5 md:gap-8 items-start p-5 md:p-8 flex-1 min-w-[300px] cursor-pointer transition-colors duration-300 rounded-none border border-transparent hover:border-[#333]"
      style={{ backgroundColor: hovered ? "#181818" : "#ebe7df" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full bg-[#181818] flex items-center justify-center overflow-hidden" style={{ aspectRatio: "4 / 3" }}>
         <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col gap-3 md:gap-4 w-full">
        <p className="font-normal text-xl md:text-2xl tracking-tight w-full transition-colors duration-300"
          style={{ fontFamily: "Montserrat, sans-serif", letterSpacing: "-0.48px", color: hovered ? "#f5f3ee" : "#181818" }}>
          {project.title}
        </p>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: typeof PROJECTS[0]; onClose: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    window.history.pushState({ modalOpen: true }, "");

    requestAnimationFrame(() => setIsOpen(true));

    const handlePopState = () => {
      triggerClose();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const triggerClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      triggerClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-center">
      <div 
        onClick={triggerClose}
        className={`absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-500 ease-out ${
          isClosing || !isOpen ? "opacity-0" : "opacity-100"
        }`}
      />

      <button
        onClick={triggerClose}
        className={`fixed top-6 right-6 md:top-8 md:right-8 bg-[#f5f3ee] text-[#181818] w-12 h-12 flex items-center justify-center hover:bg-accent hover:text-[#f5f3ee] transition-all duration-500 ease-out z-[120] rounded-none cursor-pointer shadow-2xl ${
          isClosing || !isOpen ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
        aria-label="Close modal"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div 
        onClick={handleBackdropClick}
        className="relative w-full overflow-y-auto flex justify-center"
      >
        <div className={`w-full max-w-[1200px] bg-[#181818] min-h-full flex flex-col shadow-2xl transition-all duration-500 ease-out transform ${
           isClosing || !isOpen ? "opacity-0 scale-98 translate-y-6" : "opacity-100 scale-100 translate-y-0"
        }`}>
           {project.modalImages.map((imgSrc, i) => (
             <div key={i} className={`w-full flex items-center justify-center ${i % 2 === 0 ? 'bg-[#1e1e1e]' : 'bg-[#181818]'}`}>
                <img src={imgSrc} alt={`Project Detail ${i + 1}`} className="w-full h-auto object-cover" />
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { activeId, setManualActiveId } = useScrollspy(["hero", "work", "impact", "about", "contact"]);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [isWorkVisible, setIsWorkVisible] = useState(false);

  const heroFade = useScrollFadeIn(0.05);
  const workFade = useScrollFadeIn(0.1);
  const impactFade = useScrollFadeIn(0.1);
  const aboutFade = useScrollFadeIn(0.1);

  useEffect(() => {
    const workSection = document.getElementById("work");
    if (!workSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsWorkVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(workSection);
    return () => observer.disconnect();
  }, []);

  const handleSmooth = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    
    if (element) {
      setManualActiveId(id);
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <div className="flex flex-col items-center w-full" style={{ backgroundColor: "#f5f3ee" }}>
        
        {/* Header */}
        <nav className="sticky top-0 z-50 w-full flex items-center justify-center bg-[#f5f3ee]/80 backdrop-blur-md py-4 px-5 md:px-20 md:py-6">
          <div className="w-full max-w-[1440px] flex items-center justify-between md:px-4">
            <p className="font-black min-w-[136px] text-[#181818] text-3xl md:text-4xl" style={{ fontFamily: "Montserrat, sans-serif" }}>
              amin<span className="text-accent">.</span>
            </p>
            <div className="hidden md:flex gap-8 items-center">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = activeId === href.replace("#", "");
                return (
                  <a 
                    key={href} 
                    href={href} 
                    onClick={(e) => handleSmooth(e, href)}
                    className={`font-normal text-md transition-colors duration-200 hover:text-accent ${isActive ? "text-accent" : "text-[#181818]"}`}
                    style={{ fontFamily: "Montserrat, sans-serif" }}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
            
            <button 
              onClick={(e) => handleSmooth(e, '#contact')}
              className="bg-transparent border border-[#181818] text-[#181818] font-bold text-sm md:text-base px-8 py-3 rounded-none hover:border-accent hover:text-accent transition-colors flex items-center justify-center cursor-pointer" 
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              CONTACT
            </button>
          </div>
        </nav>

        <main className="w-full max-w-[1440px]">
          {/* Hero Section */}
          <section id="hero" className="w-full relative flex flex-col items-center justify-center min-h-[calc(100vh-80px)] py-5 px-0 md:pt-12 pb-24 px-5">
            <div className="bg-[#EBE7DF] w-full max-w-[1440px] flex-1 relative overflow-hidden flex flex-col rounded-none">
              <div className="absolute top-0 left-0 w-[600px] h-[600px] pointer-events-none opacity-[0.04] -translate-x-1/4 -translate-y-1/4">
                {/* <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path fill="none" stroke="#181818" strokeWidth="0.5" d="M50,10 A40,40 0 1,0 50,90 A40,40 0 1,0 50,10 Z M50,20 A30,30 0 1,0 50,80 A30,30 0 1,0 50,20 Z M50,30 A20,20 0 1,0 50,70 A20,20 0 1,0 50,30 Z M50,40 A10,10 0 1,0 50,60 A10,10 0 1,0 50,40 Z"/>
                </svg> */}
              </div>

              <div 
                ref={heroFade.domRef}
                className={`flex flex-col lg:flex-row items-stretch justify-between w-full h-full flex-1 z-10 relative transition-all duration-1000 ease-out transform ${
                  heroFade.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
              >
                {/* ستون متن: کل بلاک در موبایل وسط‌چین (justify-center items-center) اما محتوا چپ‌چین (text-left) است */}
                <div className="flex flex-col justify-center items-center lg:items-start flex-1 p-[28px] lg:py-[80px] lg:px-[100px]">
                  <div className="flex flex-col gap-5 md:gap-9 text-left mx-auto lg:mx-0 w-full max-w-[580px]">
                    <h1 className="font-bold text-[#181818] leading-[1.1] tracking-tight text-left" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(36px, 4vw, 60px)" }}>
                      Bridging user needs and business <span className="text-accent">growth</span>.
                    </h1>
                    <p className="font-light text-[#181818] text-left" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(18px, 2vw, 24px)" }}>
                      <b>Hi.</b> <br></br> I'm <b>Amin Abdolmaleki</b>, a Product Designer with 4+ years of experience turning user insights and data into products that drive measurable business impact.
                    </p>
                    
                    <div className="mt-4 flex justify-start">
                      <a 
                        href="/amin-abdolmaleki-resume.pdf" 
                        download="Amin_Abdolmaleki_Resume.pdf"
                        className="bg-[#181818] text-[#f5f3ee] justify-center w-full md:w-fit font-normal text-md md:text-lg px-12 py-4 md:py-5 rounded-none hover:bg-accent transition-colors inline-flex items-center gap-4 cursor-pointer" 
                        style={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        DOWNLOAD RESUME
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* کارت مشکی با عرض ۳۵ درصد و افکت نویز (Grain Texture) */}
                <div className="hidden lg:flex w-[35%] bg-[#EBE7DF] flex-col justify-end self-stretch overflow-hidden relative">
                   <img src="/hero-image-light.png" alt="Amin Abdolmaleki" className="w-full h-full object-cover object-bottom z-0" />
                   
                   {/* لایه افکت نویز روی کل کارت */}
                   <div 
                     className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay z-10"
                     style={{
                       backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                     }}
                   />
                </div>
              </div>
            </div>

            {/* فلش هدایت‌گر پایین هیرو */}
            <button 
              onClick={(e) => handleSmooth(e, '#work')}
              className={`absolute bottom-10 md:bottom-6 left-1/2 -translate-x-1/2 bg-[#181818] w-12 h-12 flex items-center justify-center hover:bg-accent transition-all duration-300 z-20 cursor-pointer ${
                isWorkVisible ? "opacity-0 pointer-events-none translate-y-4" : "opacity-100 translate-y-0"
              }`}
              aria-label="Scroll to Work"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="#f5f3ee" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </section>

          {/* Work Section */}
          <section id="work" className="w-full px-6 pt-12 pb-24">
            <div 
              ref={workFade.domRef}
              className={`transition-all duration-1000 ease-out transform ${
                workFade.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-12 gap-4">
                <h2 className="font-extrabold text-[#181818] tracking-tight" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 4vw, 40px)" }}>
                  Selected work
                </h2>
                
                <a 
                  href="https://behance.net/amin-abdolmaleki" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-2 text-[#181818] font-normal text-lg hover:text-accent transition-colors cursor-pointer"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  See more
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PROJECTS.map((project, i) => (
                  <CaseStudyCard key={i} project={project} onClick={() => setActiveProject(i)} />
                ))}
              </div>

              <div className="flex md:hidden justify-center mt-8">
                <a 
                  href="https://behance.net/amin-abdolmaleki" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#181818] font-normal text-md hover:text-accent transition-colors cursor-pointer"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  See more
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </a>
              </div>
            </div>
          </section>

          {/* Impact Section */}
          <section id="impact" className="w-full px-6 pt-4 md:pt-12 pb-24">
            <div 
              ref={impactFade.domRef}
              className={`transition-all duration-1000 ease-out transform ${
                impactFade.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="font-extrabold text-[#181818] mb-6 md:mb-12 tracking-tight" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 4vw, 40px)" }}>
                Impact I've driven
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {IMPACT_STATS.map((stat, i) => (
                  <div key={i} className="bg-[#EBE7DF] flex flex-col gap-3 p-5 md:p-8 rounded-none">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                    <p className="font-normal text-[#181818] tracking-tight text-sm md:text-base" style={{ fontFamily: "Montserrat, sans-serif" }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="w-full px-6 pt-4 md:pt-12 pb-24">
            <div 
              ref={aboutFade.domRef}
              className={`transition-all duration-1000 ease-out transform ${
                aboutFade.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <h2 className="font-extrabold text-[#181818] mb-6 md:mb-12 tracking-tight" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 4vw, 40px)" }}>
                About me
              </h2>
              <p className="font-light text-[#181818]" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.6 }}>
                I'm a Product Designer with 4+ years of experience designing data-informed products and collaborating across cross-functional teams to solve product challenges. Experienced in driving initiatives from discovery and research through experimentation, delivery, and post-launch analysis. Focused on combining user insights, quantitative data, and business strategy to build products that create measurable impact.
              </p>
            </div>
          </section>
        </main>

        {/* Contact Section */}
        <section id="contact" className="w-full bg-[#181818] flex justify-center">
          <div className="w-full max-w-[1440px] px-6 py-10 md:py-32 flex flex-col md:flex-row justify-between items-start gap-16">
            
            <div className="w-full md:w-[60%] flex flex-col gap-6">
              <h2 className="font-bold text-[#f5f3ee] tracking-tight" style={{ fontFamily: "Montserrat, sans-serif", fontSize: "clamp(28px, 4vw, 48px)" }}>
                Have a complex product problem that needs solving?
              </h2>
              <p className="font-light text-accent text-xl md:text-3xl" style={{ fontFamily: "Montserrat, sans-serif" }}>Let's talk.</p>
            </div>

            <div className="w-full md:w-[40%] flex flex-col">
              <div className="h-px bg-[#f5f3ee]/20" />
              
              <div className="flex items-center justify-between py-6">
                <span className="text-[#bebcb8] text-xs md:text-md tracking-widest">EMAIL</span>
                <a href="mailto:amin.abdolmaleki@gmail.com" className="text-[#f5f3ee] text-sm md:text-base font-semibold hover:text-accent transition-colors">1amin.abdolmaleki@gmail.com</a>
              </div>
              <div className="h-px bg-[#f5f3ee]/20" />

              <div className="flex items-center justify-between py-6">
                <span className="text-[#bebcb8] text-xs md:text-md tracking-widest">LINKEDIN</span>
                <a href="https://linkedin.com/in/amin-abdolmaleki" target="_blank" rel="noopener noreferrer" className="text-[#f5f3ee] text-sm md:text-base font-semibold hover:text-accent transition-colors underline md:no-underline">
                  <span className="inline md:hidden">amin-abdolmaleki</span>
                  <span className="hidden md:inline">linkedin.com/in/amin-abdolmaleki</span>
                </a>
              </div>
              <div className="h-px bg-[#f5f3ee]/20" />

              <div className="flex items-center justify-between py-6">
                <span className="text-[#bebcb8] text-xs md:text-md tracking-widest">BEHANCE</span>
                <a href="https://behance.net/amin-abdolmaleki" target="_blank" rel="noopener noreferrer" className="text-[#f5f3ee] font-semibold text-sm md:text-base hover:text-accent transition-colors underline md:no-underline">
                  <span className="inline md:hidden">amin-abdolmaleki</span>
                  <span className="hidden md:inline">behance.net/amin-abdolmaleki</span>
                </a>
              </div>
              <div className="h-px bg-[#f5f3ee]/20" />
            </div>

          </div>
        </section>

        <footer className="w-full bg-[#181818] border-t border-[#f5f3ee]/10 flex justify-center">
          <div className="w-full max-w-[1440px] px-5 py-6 flex items-center justify-between text-[#bebcb8] text-xs md:text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>
            <p>Amin Abdolmaleki</p>
            <p className="opacity-50">2026</p>
          </div>
        </footer>
      </div>

      {activeProject !== null && (
        <ProjectModal project={PROJECTS[activeProject]} onClose={() => setActiveProject(null)} />
      )}
    </>
  );
}