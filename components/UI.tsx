
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Github, Linkedin, Mail, Code, Box, Layers, Terminal, ExternalLink, Beaker, Zap, Cpu, Scan } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Sub-components for "Crawling UI" details ---

const GridOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" 
       style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
  </div>
);

const CornerBrackets = () => (
  <div className="fixed inset-0 pointer-events-none z-50 p-2 sm:p-4 md:p-6 mix-blend-difference">
    <div className="absolute top-2 left-2 sm:top-4 sm:left-4 md:top-6 md:left-6 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 border-t border-l sm:border-t-2 sm:border-l-2 border-white/40"></div>
    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 md:top-6 md:right-6 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 border-t border-r sm:border-t-2 sm:border-r-2 border-white/40"></div>
    <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 md:bottom-6 md:left-6 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 border-b border-l sm:border-b-2 sm:border-l-2 border-white/40"></div>
    <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 border-b border-r sm:border-b-2 sm:border-r-2 border-white/40"></div>
  </div>
);

const HUD = () => (
  <div className="fixed inset-0 pointer-events-none z-40 text-[8px] sm:text-[10px] md:text-xs font-mono mix-blend-difference text-white/60">
    <div className="absolute top-4 left-4 sm:top-8 sm:left-8 md:left-16 flex gap-2 sm:gap-4">
      <span>SYS: <span className="text-emerald-400">ON</span></span>
      <span className="hidden sm:inline">V.2.1.0</span>
    </div>
    <div className="absolute top-4 right-4 sm:top-8 sm:right-8 md:right-16 hidden sm:block">
      <span>COORDS: <span className="coordinate-update">00.00.00</span></span>
    </div>
    <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 md:left-16 flex gap-4 sm:gap-8">
      <span className="animate-pulse text-[7px] sm:text-[10px]">_SCROLL</span>
    </div>
    <div className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 sm:gap-2 items-end">
      {['01', '02', '03', '04', '05', '06'].map(n => (
        <div key={n} className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white/20 rounded-full nav-dot"></div>
      ))}
    </div>
  </div>
);

const SectionTitle = ({ number, title, className }: { number: string, title: string, className?: string }) => (
  <div className={`flex items-baseline gap-2 sm:gap-4 mb-4 sm:mb-6 md:mb-8 border-b border-white/10 pb-2 sm:pb-4 ${className || ''}`}>
    <span className="font-mono text-emerald-400 text-[10px] sm:text-xs md:text-sm">/{number}</span>
    <h2 className="text-sm sm:text-base md:text-lg lg:text-2xl font-light uppercase tracking-widest">{title}</h2>
  </div>
);

// --- Main UI Component ---

const UI: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const journeyScrollContainerRef = useRef<HTMLDivElement>(null);

  // Helper to split text for animation
  const splitText = (text: string, className = "") => {
    return text.split("").map((char, index) => (
      <span key={index} className={`inline-block opacity-0 hero-char transform translate-y-4 ${className}`}>
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // 0. Global: Update Coordinates on Scroll
      ScrollTrigger.create({
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const el = document.querySelector('.coordinate-update');
          if(el) el.textContent = `${(self.progress * 100).toFixed(2)}.${(Math.random()*99).toFixed(0)}`;
        }
      });

      // 1. Hero Text Reveal
      gsap.to(".hero-char", {
        y: 0,
        opacity: 1,
        stagger: 0.03,
        duration: 1,
        ease: "power4.out",
        delay: 0.2
      });

      gsap.from(".hero-sub", {
        y: 20,
        opacity: 0,
        duration: 1,
        delay: 1,
        ease: "power2.out"
      });

      // 2. Generic Section Entrance Animations (STAGGERED)
      gsap.utils.toArray<HTMLElement>('.section-animate').forEach((section) => {
        const staggerItems = section.querySelectorAll('.stagger-item');
        const target = staggerItems.length > 0 ? staggerItems : section;
        
        gsap.fromTo(target, 
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1, // Stagger delays for children
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%", 
            }
          }
        );
      });

      // 3. Statement Section (Text Highlight)
      const statementWords = gsap.utils.toArray<HTMLElement>(".statement-word");
      gsap.to(statementWords, {
        color: "white",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "#statement-section",
          start: "top 70%",
          end: "bottom 60%",
          scrub: 1,
        }
      });

      // 4. Journey Horizontal Scroll
      if (journeyRef.current && journeyScrollContainerRef.current) {
        const scrollWidth = journeyScrollContainerRef.current.scrollWidth;
        const windowWidth = window.innerWidth;
        
        const horizontalTween = gsap.to(journeyScrollContainerRef.current, {
          x: -(scrollWidth - windowWidth),
          ease: "none",
          scrollTrigger: {
            trigger: journeyRef.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            invalidateOnRefresh: true,
            id: "journey-pin"
          }
        });

        gsap.utils.toArray(".skill-card").forEach((card: any) => {
          // A. Parallax Background Number
          gsap.to(card.querySelector(".skill-bg"), {
            x: 50,
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true
            }
          });

          // B. Icon Bounce/Rotation Entrance
          const icon = card.querySelector(".skill-icon");
          if (icon) {
            gsap.fromTo(icon, 
              { scale: 0.5, y: 30, rotation: -90, opacity: 0 },
              {
                scale: 1,
                y: 0,
                rotation: 0,
                opacity: 1,
                duration: 1.2,
                ease: "back.out(2)", // Distinct pop/bounce effect
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontalTween,
                  start: "left 85%", // Triggers slightly before the icon is fully centered
                  toggleActions: "play none none reverse"
                }
              }
            );
          }
        });
      }

      // 5. PROCESS SECTION ANIMATION (Sticky Steps)
      const steps = gsap.utils.toArray<HTMLElement>(".process-step");
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          onEnter: () => gsap.to(step, { opacity: 1, x: 0, duration: 0.5 }),
          onLeave: () => gsap.to(step, { opacity: 0.2, x: -20, duration: 0.5 }),
          onEnterBack: () => gsap.to(step, { opacity: 1, x: 0, duration: 0.5 }),
          onLeaveBack: () => gsap.to(step, { opacity: 0.2, x: -20, duration: 0.5 }),
        });
      });

      // 6. Project Cards Animation
      gsap.utils.toArray<HTMLElement>('.project-card').forEach((card) => {
        gsap.fromTo(card, 
          { y: 100, opacity: 0 },
          {
            y: 0, 
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );

        const img = card.querySelector('img');
        if (img) {
          gsap.fromTo(img, 
            { scale: 1.2, opacity: 0, filter: 'blur(10px)' },
            {
              scale: 1,
              opacity: 0.6,
              filter: 'blur(0px)',
              duration: 1.5,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
              },
              onComplete: () => {
                gsap.set(img, { clearProps: "all" });
              }
            }
          );
        }
      });

      // 7. LAB GRID STAGGER
      ScrollTrigger.batch(".lab-item", {
        start: "top 85%",
        onEnter: batch => gsap.to(batch, {opacity: 1, y: 0, stagger: 0.15, overwrite: true}),
        onLeave: batch => gsap.set(batch, {opacity: 0, y: 50, overwrite: true}),
        onEnterBack: batch => gsap.to(batch, {opacity: 1, y: 0, stagger: 0.15, overwrite: true}),
        onLeaveBack: batch => gsap.set(batch, {opacity: 0, y: 50, overwrite: true})
      });

      // 8. Contact Mask Reveal
      gsap.set("#contact-mask", { clipPath: "circle(0% at 50% 50%)" });
      
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact-section",
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
          id: "contact-reveal"
        }
      });
      
      contactTl
        .to("#contact-mask", {
          clipPath: "circle(150% at 50% 50%)", 
          duration: 1,
          ease: "power2.inOut"
        })
        .from(".contact-stagger", {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out"
        }, 0.3);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-10 w-full selection:bg-emerald-500/30">
      <GridOverlay />
      <CornerBrackets />
      <HUD />

      {/* SECTION 1: HERO */}
      <section id="hero" className="min-h-screen w-full flex flex-col justify-center px-4 sm:px-8 md:px-16 lg:px-24 py-20 relative">
        <div className="z-20">
          <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-8 hero-sub">
             <div className="w-6 sm:w-8 md:w-12 h-[1px] bg-emerald-400"></div>
             <span className="font-mono text-emerald-400 text-[9px] sm:text-[10px] md:text-xs tracking-widest">PORTFOLIO 2024</span>
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter leading-[0.85] sm:leading-[0.9] mb-4 sm:mb-8 mix-blend-overlay">
            {splitText("DIGITAL")}
            <br />
            {splitText("ALCHEMIST")}
          </h1>
          <div className="max-w-xs sm:max-w-md md:max-w-xl hero-sub text-gray-400 font-light text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
            <p>Constructing high-fidelity digital experiences. <br className="hidden sm:block"/> 
            Blending <span className="text-white font-mono">React</span> precision with <span className="text-white font-mono">WebGL</span> fluidity.</p>
          </div>
        </div>
        <div className="absolute bottom-12 right-8 sm:bottom-16 sm:right-16 md:bottom-24 md:right-24 hidden sm:block hero-sub">
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 border border-white/10 rounded-full animate-spin-slow flex items-center justify-center">
             <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATEMENT */}
      <section id="statement-section" className="min-h-screen w-full flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-32 py-16 sm:py-24 md:py-32 bg-gradient-to-b from-transparent to-black/80">
        <div className="max-w-5xl section-animate">
          <SectionTitle number="01" title="The Philosophy" className="stagger-item" />
          <div className="stagger-item mb-8 sm:mb-12 md:mb-16">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-snug sm:leading-tight font-bold text-gray-800">
              {("The web is no longer a static archive. It is a living, breathing canvas. I build interfaces that react, morph, and guide the user through a narrative journey. Performance is the heartbeat; aesthetics are the soul.").split(" ").map((word, i) => (
                <span key={i} className="statement-word inline-block mr-1.5 sm:mr-2 md:mr-3 transition-colors duration-200">{word}</span>
              ))}
            </p>
          </div>
          <div className="stagger-item grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 font-mono text-[9px] sm:text-[10px] md:text-xs text-gray-500 uppercase tracking-widest border-t border-white/10 pt-6 sm:pt-8">
             <div><span className="block text-white mb-1 sm:mb-2">Role</span>Creative Dev</div>
             <div><span className="block text-white mb-1 sm:mb-2">Location</span>Global / Remote</div>
             <div><span className="block text-white mb-1 sm:mb-2">Focus</span>R3F / WebGL</div>
             <div><span className="block text-white mb-1 sm:mb-2">Status</span>Available</div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE JOURNEY */}
      <section 
        id="journey-pin-container" 
        ref={journeyRef} 
        className="h-screen w-full overflow-hidden flex flex-col justify-center relative bg-black/20 backdrop-blur-sm"
      >
        <div 
          ref={journeyScrollContainerRef} 
          className="flex flex-row items-center h-full px-4 sm:px-6 md:px-16 lg:px-32 w-[400vw] sm:w-[380vw] md:w-[350vw] gap-6 sm:gap-12 md:gap-24"
        >
           {/* Intro */}
           <div className="w-[85vw] sm:w-[70vw] md:w-[30vw] flex-shrink-0 flex flex-col justify-center h-full pl-2 sm:pl-4 md:pl-0 section-animate">
              <SectionTitle number="02" title="Technical Arsenal" className="stagger-item" />
              <h3 className="stagger-item text-3xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 leading-none">The <br/> Toolkit</h3>
              <p className="stagger-item text-gray-400 max-w-md text-xs sm:text-sm md:text-base">Drag or scroll to explore the technologies powering my work.</p>
              <div className="stagger-item">
                <ArrowRight className="mt-4 sm:mt-8 text-emerald-400 animate-pulse w-5 h-5 sm:w-6 sm:h-6" />
              </div>
           </div>
           
           {/* Skills Cards */}
           {[
             { num: '01', icon: Code, title: 'Frontend Architecture', color: 'emerald', desc: 'React, Next.js, TS', tags: ['React', 'TypeScript', 'Tailwind', 'Zustand'] },
             { num: '02', icon: Box, title: 'Creative WebGL', color: 'indigo', desc: 'Three.js, GLSL, R3F', tags: ['Three.js', 'Shaders', 'Drei', 'Post-FX'] },
             { num: '03', icon: Layers, title: 'Motion & Interaction', color: 'rose', desc: 'GSAP, Framer Motion', tags: ['GSAP', 'ScrollTrigger', 'SVG', 'Canvas'] }
           ].map((skill, i) => (
             <div key={i} className={`skill-card w-[85vw] sm:w-[70vw] md:w-[40vw] flex-shrink-0 h-[55vh] sm:h-[60vh] bg-white/5 border border-white/10 p-5 sm:p-8 md:p-12 rounded-xl sm:rounded-2xl relative overflow-hidden group hover:border-${skill.color}-500/50 transition-colors duration-500`}>
                <div className="skill-bg absolute -right-10 sm:-right-20 -bottom-10 sm:-bottom-20 text-[6rem] sm:text-[10rem] md:text-[20rem] font-bold text-white/5 select-none transition-transform">{skill.num}</div>
                <skill.icon size={32} className={`skill-icon mb-4 sm:mb-8 text-${skill.color}-400 sm:w-12 sm:h-12`} />
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4">{skill.title}</h3>
                <p className="text-gray-400 mb-4 sm:mb-8 leading-relaxed text-xs sm:text-sm md:text-base">{skill.desc}</p>
                <ul className="grid grid-cols-2 gap-2 sm:gap-4 font-mono text-[10px] sm:text-xs md:text-sm text-gray-300">
                  {skill.tags.map((tag, t) => (
                    <li key={t} className="flex items-center gap-1.5 sm:gap-2"><div className={`w-1 h-1 bg-${skill.color}-400`}></div>{tag}</li>
                  ))}
                </ul>
             </div>
           ))}
        </div>
      </section>

      {/* SECTION 4: THE PROCESS */}
      <section id="process-section" className="min-h-screen w-full flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-24 md:py-32">
        <div className="w-full max-w-7xl flex flex-col md:flex-row gap-10 sm:gap-16 md:gap-20">
           <div className="md:w-1/2 section-animate">
              <div className="md:sticky md:top-32">
                 <SectionTitle number="03" title="The Method" className="stagger-item" />
                 <h3 className="stagger-item text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 md:mb-8">Order From <br/> Chaos.</h3>
                 <p className="stagger-item text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-md">
                   Great digital products aren't just written; they are architected. My workflow ensures consistency, performance, and scalability from line one.
                 </p>
                 <div className="stagger-item mt-6 sm:mt-8 md:mt-12 p-4 sm:p-6 bg-amber-500/10 border border-amber-500/20 rounded-lg backdrop-blur-sm">
                    <span className="text-amber-400 font-mono text-[10px] sm:text-xs block mb-1 sm:mb-2">CURRENT STATE</span>
                    <span className="text-white font-bold text-sm sm:text-base">ARCHITECTURAL PRECISION</span>
                 </div>
              </div>
           </div>
           <div className="md:w-1/2 flex flex-col gap-12 sm:gap-20 md:gap-32 pt-8 md:pt-0">
             {[
               { title: 'Discovery & Strategy', desc: 'Understanding the core problem. Defining technical constraints and user needs before writing a single line of code.', icon: Scan },
               { title: 'System Architecture', desc: 'Designing the component hierarchy, state management strategy, and data flow. Selecting the right tools for the job.', icon: Cpu },
               { title: 'Rapid Prototyping', desc: 'Building high-fidelity interactive mockups in code. Testing motion, interaction, and responsiveness early.', icon: Zap },
               { title: 'Production & Polish', desc: 'Rigorous testing, performance profiling, accessibility auditing, and the final coat of "pixel-perfect" polish.', icon: Terminal }
             ].map((step, i) => (
               <div key={i} className="process-step opacity-20 transform -translate-x-5 transition-all duration-500">
                  <div className="flex items-center gap-2 sm:gap-4 mb-2 sm:mb-4">
                     <span className="font-mono text-amber-500 text-base sm:text-lg md:text-xl">0{i+1}</span>
                     <div className="h-[1px] w-8 sm:w-12 bg-amber-500/50"></div>
                  </div>
                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4">{step.title}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base md:text-lg">{step.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* SECTION 5: PROJECTS */}
      <section id="projects-section" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 lg:px-24 w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-10 sm:gap-16 md:gap-20">
        <div className="md:w-1/3 section-animate">
           <div className="md:sticky md:top-32">
             <SectionTitle number="04" title="Selected Works" className="stagger-item" />
             <p className="stagger-item text-gray-400 mt-4 sm:mt-6 md:mt-8 mb-6 sm:mb-8 text-xs sm:text-sm md:text-base">
               A collection of experiments, commercial projects, and open source contributions.
             </p>
             <div className="stagger-item hidden md:flex flex-col gap-4 text-xs font-mono text-gray-500">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>CLIENTS</span>
                  <span>VARIOUS</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>YEAR</span>
                  <span>2022-2024</span>
                </div>
             </div>
           </div>
        </div>
        <div className="md:w-2/3 flex flex-col gap-12 sm:gap-20 md:gap-32">
           {[
             { 
               title: "Neon Horizon", 
               type: "Immersive Commerce", 
               desc: "A WebGL racing experience built for high-end performance marketing.", 
               img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
             },
             { 
               title: "Cyber Dust", 
               type: "Portfolio Theme", 
               desc: "Experimental particle system focusing on fluid dynamics and GPGPU.", 
               img: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2080&auto=format&fit=crop"
             },
             { 
               title: "Void UI", 
               type: "Design System", 
               desc: "A component library focusing on brutality and accessibility.", 
               img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop"
             }
           ].map((project, i) => (
             <div key={i} className="project-card group cursor-pointer border-t border-white/10 pt-6 sm:pt-8 md:pt-12">
               <div className="flex justify-between items-baseline mb-2 sm:mb-4">
                 <span className="font-mono text-[10px] sm:text-xs text-emerald-400">0{i + 1}</span>
                 <span className="font-mono text-[10px] sm:text-xs text-gray-500 uppercase">{project.type}</span>
               </div>
               <div className="aspect-[16/9] bg-gray-900 rounded-lg overflow-hidden border border-white/5 mb-4 sm:mb-6 md:mb-8 relative group">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-[2px]">
                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      <div className="bg-white text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full flex items-center gap-2 font-bold uppercase tracking-wider text-[10px] sm:text-xs hover:bg-emerald-400 transition-colors">
                        View Case Study <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" />
                      </div>
                    </div>
                  </div>
               </div>
               <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-4 group-hover:translate-x-2 sm:group-hover:translate-x-4 transition-transform duration-300">{project.title}</h3>
               <p className="text-gray-400 text-sm sm:text-base md:text-lg">{project.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* SECTION 6: R&D LAB */}
      <section id="lab-section" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 lg:px-24 w-full bg-neutral-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 md:mb-16 section-animate gap-4 md:gap-0">
             <div className="stagger-item">
               <SectionTitle number="05" title="R&D Lab" />
               <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">Experimental <br/> Sketches</h3>
             </div>
             <p className="stagger-item text-left md:text-right text-gray-500 font-mono text-[10px] sm:text-xs mt-4 md:mt-0">
               // GLSL SHADERS <br/> // PHYSICS SIMS <br/> // AUDIO REACTIVE
             </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
             {[
               { name: "Fluid_Sim_01", tag: "GPGPU" },
               { name: "Raymarch_X", tag: "SDF" },
               { name: "Audio_Viz_Pro", tag: "WebAudio" },
               { name: "Particles_Z", tag: "Instancing" }
             ].map((item, i) => (
               <div key={i} className="lab-item aspect-square bg-black border border-white/10 p-3 sm:p-4 md:p-6 flex flex-col justify-between hover:bg-pink-500/10 hover:border-pink-500/50 transition-colors group cursor-crosshair opacity-0 transform translate-y-8">
                  <div className="flex justify-between items-start">
                    <Beaker size={16} className="text-gray-600 group-hover:text-pink-400 transition-colors sm:w-5 sm:h-5" />
                    <ExternalLink size={12} className="text-gray-800 group-hover:text-white transition-colors sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[8px] sm:text-[10px] text-pink-500 mb-1 sm:mb-2 block">{item.tag}</span>
                    <h4 className="font-bold text-xs sm:text-sm md:text-base lg:text-lg group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform">{item.name}</h4>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CONTACT */}
      <section id="contact-section" className="h-screen w-full relative">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4">
           <h2 className="text-[14vw] sm:text-[12vw] font-bold opacity-10 uppercase text-center leading-none">
             Start <br/> The Journey
           </h2>
        </div>

        <div 
          id="contact-mask" 
          className="absolute inset-0 w-full h-full bg-white text-black flex flex-col items-center justify-center overflow-hidden will-change-[clip-path]"
        >
          <div className="absolute inset-0 opacity-[0.05]" 
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          </div>

          <div className="contact-content flex flex-col items-center justify-center z-10 p-4 sm:p-6 md:p-8 text-center max-w-4xl w-full">
            <span className="contact-stagger font-mono text-[10px] sm:text-xs md:text-sm mb-2 sm:mb-4 tracking-widest text-gray-500">/06 CONTACT</span>
            <h2 className="contact-stagger text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-bold text-center mb-4 sm:mb-8 md:mb-12 tracking-tighter leading-none">
              LET'S <br/> COLLABORATE
            </h2>
            
            <p className="contact-stagger text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-6 sm:mb-8 md:mb-12 max-w-xs sm:max-w-lg md:max-w-2xl leading-relaxed px-2">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <button 
              className="contact-stagger group relative inline-flex items-center gap-2 sm:gap-4 px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 bg-black text-white rounded-none hover:bg-emerald-500 transition-colors duration-300 overflow-hidden"
            >
              <span className="relative z-10 font-mono text-xs sm:text-sm md:text-lg font-bold uppercase tracking-widest">Init_Comms()</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </button>

            <div className="contact-stagger mt-8 sm:mt-12 md:mt-16 lg:mt-24 flex gap-4 sm:gap-6 md:gap-8 lg:gap-12">
               {[Github, Linkedin, Mail].map((Icon, i) => (
                 <a key={i} href="#" className="p-2.5 sm:p-3 md:p-4 border border-black/10 rounded-full hover:bg-black hover:text-white transition-all duration-300 hover:scale-110">
                   <Icon size={18} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />
                 </a>
               ))}
            </div>
            
            <div className="contact-stagger absolute bottom-4 sm:bottom-6 md:bottom-8 w-full flex flex-col sm:flex-row justify-center sm:justify-between gap-1 sm:gap-0 px-4 sm:px-8 font-mono text-[8px] sm:text-[10px] md:text-xs text-gray-400 uppercase">
               <span>© 2024 Alex Osborn</span>
               <span>All Rights Reserved</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default UI;
