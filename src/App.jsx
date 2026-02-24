import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Activity, Zap, Calendar, Check, Globe, Mail, Phone, MapPin, X } from 'lucide-react';
import { LanguageProvider, useLanguage } from './LanguageContext';

gsap.registerPlugin(ScrollTrigger);

// ANTIGRAVITY FLOATING PARTICLES
function AntigravityParticles() {
  const containerRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const particles = particlesRef.current;
    const container = containerRef.current;
    if (!container) return;

    // Create physics simulation for each particle
    particles.forEach((particle) => {
      if (!particle) return;

      // Random initial properties
      const startX = Math.random() * window.innerWidth;
      const startY = Math.random() * window.innerHeight;
      const size = 20 + Math.random() * 60;
      const duration = 15 + Math.random() * 25;
      const delay = Math.random() * 5;

      // Set initial position and size
      gsap.set(particle, {
        x: startX,
        y: startY,
        width: size,
        height: size,
        opacity: 0.15 + Math.random() * 0.25,
      });

      // Create floating animation with physics-like motion
      const floatAnimation = gsap.timeline({ repeat: -1, delay });

      floatAnimation.to(particle, {
        y: -window.innerHeight - 200,
        x: `+=${-100 + Math.random() * 200}`,
        rotation: 360 + Math.random() * 360,
        duration: duration,
        ease: 'none',
        onComplete: () => {
          // Reset to bottom when particle goes off screen
          gsap.set(particle, {
            y: window.innerHeight + 100,
            x: Math.random() * window.innerWidth,
          });
        },
      });

      // Add subtle horizontal drift
      gsap.to(particle, {
        x: `+=${-50 + Math.random() * 100}`,
        duration: 3 + Math.random() * 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Handle window resize
    const handleResize = () => {
      particles.forEach((particle) => {
        if (!particle) return;
        const currentY = gsap.getProperty(particle, 'y');
        if (currentY > window.innerHeight) {
          gsap.set(particle, { y: -100 });
        }
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Create 15 floating particles
  const particleCount = 15;
  const shapes = ['circle', 'square', 'triangle'];
  const colors = ['#2E4036', '#CC5833', '#1A1A1A']; // moss, clay, charcoal

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ mixBlendMode: 'soft-light' }}
    >
      {[...Array(particleCount)].map((_, index) => {
        const shape = shapes[index % shapes.length];
        const color = colors[index % colors.length];

        return (
          <div
            key={index}
            ref={(el) => (particlesRef.current[index] = el)}
            className="absolute"
            style={{
              backgroundColor: shape === 'triangle' ? 'transparent' : color,
              borderRadius: shape === 'circle' ? '50%' : '8px',
              borderLeft: shape === 'triangle' ? '30px solid transparent' : 'none',
              borderRight: shape === 'triangle' ? '30px solid transparent' : 'none',
              borderBottom: shape === 'triangle' ? `52px solid ${color}` : 'none',
              filter: 'blur(1px)',
            }}
          />
        );
      })}
    </div>
  );
}

// NAVBAR COMPONENT
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 px-8 py-4 rounded-[3rem] transition-all duration-500 ${
        scrolled
          ? 'bg-background/60 backdrop-blur-xl border border-primary/20 text-primary shadow-xl'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="flex items-center gap-8">
        <a href="#" className="font-heading font-bold text-2xl tracking-tight link-lift cursor-pointer">
          {t.nav.brand}
        </a>
        <div className="hidden md:flex items-center gap-6">
          <a href="#results" className="link-lift text-sm font-medium">
            Results
          </a>
          <a href="#services" className="link-lift text-sm font-medium">
            {t.nav.services}
          </a>
          <a href="#process" className="link-lift text-sm font-medium">
            Process
          </a>
          <a href="#pricing" className="link-lift text-sm font-medium">
            {t.nav.pricing}
          </a>
          <a href="#faq" className="link-lift text-sm font-medium">
            FAQ
          </a>
          <a href="#contact" className="link-lift text-sm font-medium">
            {t.nav.contact}
          </a>
        </div>
        <button
          onClick={toggleLanguage}
          className="btn-magnetic flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm border border-current"
          title={language === 'en' ? 'Switch to Turkish' : 'İngilizce\'ye Geç'}
        >
          <Globe className="w-4 h-4" />
          <span className="uppercase font-mono">{language === 'en' ? 'TR' : 'EN'}</span>
        </button>
        <a href="#contact" className="btn-magnetic bg-accent text-white px-6 py-2.5 rounded-full font-medium text-sm">
          {t.nav.cta}
        </a>
      </div>
    </nav>
  );
}

// HERO SECTION
function Hero() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const elements = contentRef.current.children;
      gsap.fromTo(
        elements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2670&auto=format&fit=crop)',
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-primary/80 to-primary/60" />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 px-8 md:px-16 pb-24 max-w-7xl">
        <h1 className="font-heading font-bold text-5xl md:text-7xl text-white mb-2 tracking-tight">
          {t.hero.title}
        </h1>
        <h2 className="font-drama italic text-7xl md:text-[12rem] text-white leading-none mb-8">
          {t.hero.titleDrama}
        </h2>
        <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl font-light">
          {t.hero.description}
        </p>
        <a href="#contact" className="btn-magnetic bg-accent hover:bg-accent/90 text-white px-10 py-4 rounded-full font-heading font-semibold text-lg flex items-center gap-3 group">
          {t.hero.cta}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}

// STATS SECTION
function Stats() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 px-8 md:px-16 max-w-7xl mx-auto"
    >
      {/* Main Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {t.stats.items.map((item, index) => (
          <div
            key={index}
            className="stat-item bg-background rounded-2xl p-6 border border-primary/10 text-center"
          >
            <div className="text-4xl font-heading font-bold text-accent mb-2">
              {item.value}
            </div>
            <div className="text-dark/70 text-sm">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Detailed Metrics Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="stat-item bg-white rounded-2xl p-6 border border-primary/10">
          <div className="text-3xl font-heading font-bold text-primary mb-1">
            {t.stats.metrics.analyzed}
          </div>
          <div className="text-dark/60 text-sm">{t.stats.metrics.analyzedLabel}</div>
        </div>
        <div className="stat-item bg-white rounded-2xl p-6 border border-primary/10">
          <div className="text-3xl font-heading font-bold text-primary mb-1">
            {t.stats.metrics.models}
          </div>
          <div className="text-dark/60 text-sm">{t.stats.metrics.modelsLabel}</div>
        </div>
        <div className="stat-item bg-white rounded-2xl p-6 border border-primary/10">
          <div className="text-3xl font-heading font-bold text-primary mb-1">
            {t.stats.metrics.increase}
          </div>
          <div className="text-dark/60 text-sm">{t.stats.metrics.increaseLabel}</div>
        </div>
        <div className="stat-item bg-white rounded-2xl p-6 border border-primary/10">
          <div className="text-3xl font-heading font-bold text-primary mb-1">
            {t.stats.metrics.timeframe}
          </div>
          <div className="text-dark/60 text-sm">{t.stats.metrics.timeframeLabel}</div>
        </div>
      </div>
    </section>
  );
}

// FEATURES SECTION - Card 1: Diagnostic Shuffler
function DiagnosticShuffler() {
  const { t } = useLanguage();
  const [cards, setCards] = useState(t.features.card1.items);

  useEffect(() => {
    setCards(t.features.card1.items);
  }, [t]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const newCards = [...prev];
        newCards.unshift(newCards.pop());
        return newCards;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background rounded-[2rem] p-8 shadow-lg border border-primary/10 h-full">
      <Activity className="w-8 h-8 text-accent mb-4" />
      <h3 className="font-heading font-bold text-2xl mb-2">
        {t.features.card1.title}
      </h3>
      <p className="text-dark/70 mb-8">
        {t.features.card1.description}
      </p>
      <div className="relative h-48">
        {cards.map((card, index) => (
          <div
            key={card}
            className="absolute inset-x-0 bg-white rounded-2xl p-6 border border-primary/20 shadow-md font-mono text-sm transition-all duration-700"
            style={{
              top: `${index * 20}px`,
              opacity: 1 - index * 0.3,
              transform: `scale(${1 - index * 0.05})`,
              zIndex: 3 - index,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}

// FEATURES SECTION - Card 2: Telemetry Typewriter
function TelemetryTypewriter() {
  const { t } = useLanguage();
  const [text, setText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = t.features.card2.messages;

  useEffect(() => {
    let charIndex = 0;
    const currentMessage = messages[messageIndex];

    const typeInterval = setInterval(() => {
      if (charIndex < currentMessage.length) {
        setText(currentMessage.substring(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setMessageIndex((prev) => (prev + 1) % messages.length);
          setText('');
        }, 2000);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [messageIndex, messages]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className="bg-background rounded-[2rem] p-8 shadow-lg border border-primary/10 h-full">
      <Zap className="w-8 h-8 text-accent mb-4" />
      <h3 className="font-heading font-bold text-2xl mb-2">
        {t.features.card2.title}
      </h3>
      <p className="text-dark/70 mb-8">
        {t.features.card2.description}
      </p>
      <div className="bg-dark rounded-xl p-6 font-mono text-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-accent text-xs">{t.features.card2.liveFeed}</span>
        </div>
        <div className="text-green-400 min-h-[60px]">
          {text}
          <span
            className={`inline-block w-2 h-4 bg-accent ml-1 ${
              cursorVisible ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

// FEATURES SECTION - Card 3: Cursor Protocol Scheduler
function CursorProtocolScheduler() {
  const { t } = useLanguage();
  const [activeDay, setActiveDay] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, show: false });
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  useEffect(() => {
    const sequence = async () => {
      // Show cursor
      setCursorPos({ x: 50, y: 50, show: true });
      await new Promise((r) => setTimeout(r, 500));

      // Move to random day
      const dayIndex = Math.floor(Math.random() * 7);
      const dayX = 20 + dayIndex * 14;
      setCursorPos({ x: dayX, y: 60, show: true });
      await new Promise((r) => setTimeout(r, 800));

      // Click animation
      setActiveDay(dayIndex);
      await new Promise((r) => setTimeout(r, 500));

      // Move to save button
      setCursorPos({ x: 50, y: 85, show: true });
      await new Promise((r) => setTimeout(r, 800));

      // Fade out
      setCursorPos({ x: 50, y: 85, show: false });
      await new Promise((r) => setTimeout(r, 1000));

      setActiveDay(null);
    };

    const interval = setInterval(sequence, 5000);
    sequence();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background rounded-[2rem] p-8 shadow-lg border border-primary/10 h-full">
      <Calendar className="w-8 h-8 text-accent mb-4" />
      <h3 className="font-heading font-bold text-2xl mb-2">
        {t.features.card3.title}
      </h3>
      <p className="text-dark/70 mb-8">
        {t.features.card3.description}
      </p>
      <div className="relative bg-white rounded-xl p-6 border border-primary/10 h-48">
        {/* Week Grid */}
        <div className="flex justify-around mb-6">
          {days.map((day, i) => (
            <div
              key={i}
              className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm transition-all duration-300 ${
                activeDay === i
                  ? 'bg-accent text-white scale-95'
                  : 'bg-gray-100 text-dark'
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Save Button */}
        <button className="w-full bg-primary/10 text-primary py-3 rounded-lg font-medium text-sm">
          {t.features.card3.saveSchedule}
        </button>

        {/* Animated Cursor */}
        {cursorPos.show && (
          <svg
            className="absolute pointer-events-none transition-all duration-700"
            style={{
              left: `${cursorPos.x}%`,
              top: `${cursorPos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
              fill="#CC5833"
              stroke="#CC5833"
              strokeWidth="2"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

// FEATURES SECTION
function Features() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-16 text-center">
        {t.features.title}
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="feature-card">
          <DiagnosticShuffler />
        </div>
        <div className="feature-card">
          <TelemetryTypewriter />
        </div>
        <div className="feature-card">
          <CursorProtocolScheduler />
        </div>
      </div>
    </section>
  );
}

// REAL RESULTS SECTION
function RealResults() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.result-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.realResults.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-4 max-w-3xl mx-auto">
        {t.realResults.subtitle}
      </p>
      <p className="text-dark/60 text-center mb-16 max-w-2xl mx-auto">
        {t.realResults.description}
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {t.realResults.cases.map((caseStudy, index) => (
          <div
            key={index}
            className="result-card bg-background rounded-[2rem] p-8 border border-primary/10 hover:border-primary/30 transition-all duration-300"
          >
            {/* Industry Badge */}
            <div className="text-accent text-sm font-mono mb-4">
              {caseStudy.industry}
            </div>

            {/* Company Name */}
            <h3 className="font-heading font-bold text-2xl mb-3 text-primary">
              {caseStudy.companyName}
            </h3>

            {/* AI Engine & Question */}
            <div className="bg-dark text-white rounded-xl p-4 mb-4">
              <div className="text-accent text-xs mb-2">{caseStudy.aiEngine} · AI Answer</div>
              <div className="text-sm mb-3 text-white/70">{caseStudy.question}</div>
              <div className="text-sm">● <span className="text-white">{caseStudy.answer}</span></div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {caseStudy.metrics.map((metric, i) => (
                <div key={i} className="bg-white rounded-lg p-3 border border-primary/10">
                  <div className="text-2xl font-heading font-bold text-accent mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs text-dark/60">{metric.label}</div>
                </div>
              ))}
            </div>

            {/* Timeframe & Testimonial */}
            <div className="border-t border-primary/10 pt-4">
              <div className="text-accent text-sm font-mono mb-3">{caseStudy.timeframe}</div>
              <p className="text-dark/70 italic text-sm">"{caseStudy.testimonial}"</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// SERVICES SECTION
function Services() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-item',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.services.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-16 max-w-3xl mx-auto">
        {t.services.subtitle}
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {t.services.items.map((item, index) => (
          <div
            key={index}
            className="service-item bg-background rounded-[2rem] p-8 border border-primary/10 hover:border-primary/30 transition-all duration-300"
          >
            <h3 className="font-heading font-bold text-2xl mb-4 text-primary">
              {item.title}
            </h3>
            <p className="text-dark/70 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// COMPARISON SECTION (SEO vs GEO vs AEO)
function Comparison() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.comparison-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.comparison.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-16 max-w-3xl mx-auto">
        {t.comparison.subtitle}
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {t.comparison.methods.map((method, index) => (
          <div
            key={index}
            className="comparison-card bg-background rounded-[2rem] p-8 border border-primary/10 hover:border-accent/30 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
              {method.icon === 'search' && (
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
              {method.icon === 'sparkles' && (
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              )}
              {method.icon === 'bot' && (
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              )}
            </div>
            <h3 className="font-heading font-bold text-2xl mb-4 text-primary">
              {method.name}
            </h3>
            <p className="text-dark/70 leading-relaxed">
              {method.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// PHILOSOPHY SECTION
function Philosophy() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = textRef.current.querySelectorAll('.word');
      gsap.fromTo(
        words,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.03,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-32 px-8 md:px-16 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=2670&auto=format&fit=crop)',
        }}
      />
      <div className="absolute inset-0 bg-dark" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center" ref={textRef}>
        <p className="text-white/60 text-xl md:text-2xl mb-8">
          {t.philosophy.traditional.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-2">
              {word}
            </span>
          ))}
        </p>
        <p className="text-white text-3xl md:text-6xl font-drama italic leading-tight">
          {t.philosophy.modern.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-3">
              {word}
            </span>
          ))}
          <span className="word inline-block text-accent mx-2">{t.philosophy.highlight}</span>
          {t.philosophy.era.split(' ').map((word, i) => (
            <span key={i + 100} className="word inline-block mr-3">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

// PROCESS STEPS SECTION (5-Step AI Authority)
function ProcessSteps() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4">
          {t.processSteps.title}
        </h2>
        <p className="text-dark/70 text-xl mb-3 max-w-3xl mx-auto">
          {t.processSteps.subtitle}
        </p>
        <p className="text-dark/60 max-w-2xl mx-auto">
          {t.processSteps.description}
        </p>
      </div>

      <div className="space-y-8">
        {t.processSteps.steps.map((step, index) => (
          <div
            key={index}
            className="process-card bg-background rounded-[2rem] p-8 md:p-12 border border-primary/10 hover:border-primary/30 transition-all duration-300"
          >
            <div className="grid md:grid-cols-3 gap-8 items-start">
              {/* Step Number */}
              <div>
                <div className="font-mono text-accent text-sm mb-4">STEP {step.number}</div>
                <h3 className="font-heading font-bold text-3xl mb-4 text-primary">
                  {step.title}
                </h3>
                <p className="text-dark/70 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Features List */}
              <div className="md:col-span-2">
                <div className="grid md:grid-cols-2 gap-4">
                  {step.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-white rounded-xl p-4 border border-primary/10"
                    >
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-dark/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// IMPACT METRICS SECTION
function Impact() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.impact-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.impact.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-4 max-w-3xl mx-auto">
        {t.impact.subtitle}
      </p>
      <p className="text-dark/60 text-center mb-16 max-w-2xl mx-auto">
        {t.impact.description}
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {t.impact.metrics.map((metric, index) => (
          <div
            key={index}
            className="impact-card bg-background rounded-[2rem] p-8 border border-primary/10"
          >
            {metric.range && (
              <div className="text-5xl font-heading font-bold text-accent mb-4">
                {metric.range}
              </div>
            )}
            <h3 className="font-heading font-bold text-2xl mb-3 text-primary">
              {metric.title}
            </h3>
            <p className="text-dark/70 leading-relaxed">
              {metric.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// WHY NOW SECTION
function WhyNow() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reason-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.whyNow.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-4 max-w-3xl mx-auto">
        {t.whyNow.subtitle}
      </p>
      <p className="text-dark/60 text-center mb-12 max-w-2xl mx-auto">
        {t.whyNow.description}
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {t.whyNow.reasons.map((reason, index) => (
          <div
            key={index}
            className="reason-card bg-background rounded-[2rem] p-8 border border-primary/10 hover:border-accent/30 transition-all duration-300"
          >
            <h3 className="font-heading font-bold text-xl mb-3 text-primary">
              {reason.title}
            </h3>
            <p className="text-dark/70 leading-relaxed">
              {reason.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <a
          href="#contact"
          className="btn-magnetic bg-accent hover:bg-accent/90 text-white px-10 py-4 rounded-full font-heading font-semibold text-lg inline-flex items-center gap-3 group"
        >
          {t.whyNow.cta}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}

// WHO IS THIS FOR SECTION
function WhoIsThisFor() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.criteria-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 px-8 md:px-16 max-w-5xl mx-auto"
    >
      <h3 className="font-heading font-bold text-3xl mb-4 text-center text-primary">
        {t.whoIsThisFor.title}
      </h3>
      <p className="text-dark/70 text-center mb-8">
        {t.whoIsThisFor.description}
      </p>

      <div className="space-y-4 mb-8">
        {t.whoIsThisFor.criteria.map((criterion, index) => (
          <div
            key={index}
            className="criteria-item flex items-start gap-4 bg-background rounded-2xl p-6 border border-primary/10"
          >
            <Check className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
            <span className="text-dark/80 text-lg">{criterion}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-dark/70 font-medium">
        {t.whoIsThisFor.cta}
      </p>
    </section>
  );
}

// PROTOCOL SECTION - Card with SVG Animation
function ProtocolCard({ number, title, description, animationType }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    let animationId;
    let rotation = 0;
    let offset = 0;

    const animate = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = '#CC5833';
      ctx.lineWidth = 2;

      if (animationType === 'helix') {
        // Rotating double helix
        rotation += 0.01;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = 60;

        for (let i = 0; i < 2; i++) {
          ctx.beginPath();
          for (let angle = 0; angle < Math.PI * 4; angle += 0.1) {
            const x =
              centerX + Math.cos(angle + rotation + i * Math.PI) * radius;
            const y = centerY + (angle / (Math.PI * 4)) * height - height / 2;
            if (angle === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (animationType === 'scan') {
        // Scanning laser line
        offset = (offset + 2) % height;
        ctx.strokeStyle = '#CC5833';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, offset);
        ctx.lineTo(width, offset);
        ctx.stroke();

        // Grid dots
        ctx.fillStyle = '#2E4036';
        for (let x = 20; x < width; x += 30) {
          for (let y = 20; y < height; y += 30) {
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (animationType === 'wave') {
        // EKG-style waveform
        offset += 2;
        ctx.strokeStyle = '#CC5833';
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 2) {
          const y =
            height / 2 +
            Math.sin((x + offset) * 0.05) * 30 +
            Math.sin((x + offset) * 0.02) * 15;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [animationType]);

  return (
    <div className="bg-background rounded-[2rem] p-12 md:p-16 shadow-xl">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="font-mono text-accent text-sm mb-4">
              STEP {number}
            </div>
            <h3 className="font-heading font-bold text-3xl md:text-4xl mb-4">
              {title}
            </h3>
            <p className="text-dark/70 text-lg leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={300}
              height={300}
              className="rounded-2xl bg-white border border-primary/10"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// PROTOCOL SECTION
function Protocol() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
          onEnter: () => {
            if (index > 0) {
              gsap.to(cardsRef.current[index - 1], {
                scale: 0.9,
                filter: 'blur(20px)',
                opacity: 0.5,
                duration: 0.3,
              });
            }
          },
          onLeaveBack: () => {
            if (index > 0) {
              gsap.to(cardsRef.current[index - 1], {
                scale: 1,
                filter: 'blur(0px)',
                opacity: 1,
                duration: 0.3,
              });
            }
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animationTypes = ['helix', 'scan', 'wave'];

  return (
    <section id="protocol" ref={sectionRef} className="py-24">
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-16 text-center px-8">
        {t.protocol.title}
      </h2>
      <div className="space-y-4">
        {t.protocol.steps.map((step, index) => (
          <div key={index} ref={(el) => (cardsRef.current[index] = el)} className="min-h-screen flex items-center">
            <ProtocolCard
              number={step.number}
              title={step.title}
              description={step.description}
              animationType={animationTypes[index]}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

// PRICING SECTION
function Pricing() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.pricing.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-3 max-w-3xl mx-auto">
        {t.pricing.subtitle}
      </p>
      <p className="text-dark/60 text-center mb-16 max-w-2xl mx-auto">
        {t.pricing.description}
      </p>
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {t.pricing.plans.map((plan, index) => (
          <div
            key={index}
            className={`group pricing-card rounded-[2rem] p-8 border transition-all duration-500 ease-out relative cursor-pointer
              ${plan.featured
                ? 'bg-primary text-white border-accent shadow-2xl shadow-accent/20 scale-[1.02] hover:shadow-accent/40'
                : 'bg-background border-primary/10 hover:bg-gradient-to-br hover:from-background hover:to-primary/5 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10'
              }
              hover:scale-105 hover:-translate-y-2`}
          >
            {/* Badge */}
            {plan.badge && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="px-4 py-1 rounded-full bg-accent text-white text-xs font-heading font-semibold">
                  {plan.badge}
                </span>
              </div>
            )}

            <h3 className={`font-heading font-bold text-2xl mb-2 transition-colors duration-300 ${
              plan.featured ? 'text-white' : 'text-primary group-hover:text-accent'
            }`}>
              {plan.name}
            </h3>
            <p className={`text-sm mb-6 transition-colors duration-300 ${
              plan.featured ? 'text-white/70' : 'text-dark/60 group-hover:text-dark/80'
            }`}>
              {plan.description}
            </p>
            <div className="mb-8">
              <span className={`text-4xl font-bold transition-colors duration-300 ${
                plan.featured ? 'text-white' : 'text-primary group-hover:text-accent'
              }`}>{plan.price}</span>
              <span className={`transition-colors duration-300 ${
                plan.featured ? 'text-white/70' : 'text-dark/70 group-hover:text-dark/90'
              }`}>
                {plan.period}
              </span>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check
                    className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      plan.featured ? 'text-accent' : 'text-primary'
                    }`}
                  />
                  <span className={`text-sm ${plan.featured ? 'text-white/90' : 'text-dark/80'}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`w-full py-4 rounded-full font-heading font-semibold btn-magnetic text-center block transition-all duration-300 ${
                plan.featured
                  ? 'bg-accent text-white hover:bg-white hover:text-accent hover:shadow-lg'
                  : 'bg-primary text-white hover:bg-accent hover:shadow-lg hover:scale-105'
              }`}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>

      {/* Note */}
      <p className="text-center text-dark/60 text-sm max-w-2xl mx-auto">
        {t.pricing.note}
      </p>
    </section>
  );
}

// FAQ SECTION
function FAQ() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.faq-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-4xl mx-auto"
    >
      <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
        {t.faq.title}
      </h2>
      <p className="text-dark/70 text-xl text-center mb-16">
        {t.faq.subtitle}
      </p>

      <div className="space-y-4">
        {t.faq.items.map((item, index) => (
          <div
            key={index}
            className="faq-item bg-background rounded-2xl border border-primary/10 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-8 py-6 text-left flex items-center justify-between gap-4 hover:bg-primary/5 transition-colors"
            >
              <span className="font-heading font-semibold text-lg text-primary">
                {item.question}
              </span>
              <div
                className={`flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              >
                <svg
                  className="w-4 h-4 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </button>
            {openIndex === index && (
              <div className="px-8 pb-6 text-dark/70 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// FREE ANALYSIS SECTION
function FreeAnalysis() {
  const sectionRef = useRef(null);
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.analysis-form',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Send form data to FormSubmit.co (free form submission service)
      const response = await fetch('https://formsubmit.co/ajax/bulent@referapartners.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          website: formData.website,
          _subject: `New Free Analysis Request from ${formData.fullName}`,
          _template: 'table',
          _captcha: 'false',
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ fullName: '', email: '', website: '' });

        // Show success message
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-3xl mx-auto"
    >
      <div className="analysis-form bg-gradient-to-br from-primary to-dark rounded-[3rem] p-12 md:p-16 text-white">
        <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 text-center">
          {t.freeAnalysis.title}
        </h2>
        <p className="text-white/80 text-center mb-12">
          {t.freeAnalysis.subtitle}
        </p>

        {/* Success Message */}
        {submitStatus === 'success' && (
          <div className="mb-6 p-4 rounded-2xl bg-green-500/20 border border-green-500/30 text-center">
            <p className="text-white font-semibold">
              {language === 'en'
                ? '✓ Thank you! We will send your analysis report within 48 hours.'
                : '✓ Teşekkürler! 48 saat içinde analiz raporunuzu göndereceğiz.'}
            </p>
          </div>
        )}

        {/* Error Message */}
        {submitStatus === 'error' && (
          <div className="mb-6 p-4 rounded-2xl bg-red-500/20 border border-red-500/30 text-center">
            <p className="text-white font-semibold">
              {language === 'en'
                ? '✗ Something went wrong. Please try again or contact us directly.'
                : '✗ Bir hata oluştu. Lütfen tekrar deneyin veya doğrudan bizimle iletişime geçin.'}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder={t.freeAnalysis.form.fullNamePlaceholder}
              className="w-full px-6 py-4 rounded-2xl border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder={t.freeAnalysis.form.emailPlaceholder}
              className="w-full px-6 py-4 rounded-2xl border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </div>

          <div>
            <input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              required
              placeholder={t.freeAnalysis.form.websitePlaceholder}
              className="w-full px-6 py-4 rounded-2xl border border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-accent text-white py-5 rounded-full font-heading font-semibold text-lg btn-magnetic flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/90 transition-colors"
          >
            {isSubmitting ? t.freeAnalysis.form.sending : t.freeAnalysis.form.submit}
            {!isSubmitting && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>

        <p className="text-white/60 text-sm text-center mt-6">
          {t.freeAnalysis.privacy}
        </p>
      </div>
    </section>
  );
}

// BLOG MODAL COMPONENT
function BlogModal({ post, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    // Animate modal entrance
    gsap.fromTo(
      modalRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }
    );

    // Close on escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-dark/80 backdrop-blur-sm">
      <div
        ref={modalRef}
        className="relative bg-white rounded-[2rem] max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-4 right-4 float-right z-10 w-12 h-12 rounded-full bg-dark/10 hover:bg-dark/20 flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6 text-dark" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 md:h-96 overflow-hidden rounded-t-[2rem]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="px-4 py-2 rounded-full bg-accent text-white text-xs font-heading font-semibold">
              {post.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-dark/50" />
            <span className="text-sm text-dark/60 font-mono">{post.date}</span>
          </div>

          <h1 className="font-heading font-bold text-3xl md:text-5xl mb-6 text-primary">
            {post.title}
          </h1>

          <div
            className="prose prose-lg max-w-none
              prose-headings:font-heading prose-headings:font-bold prose-headings:text-primary
              prose-h2:text-3xl prose-h2:mt-8 prose-h2:mb-4
              prose-h3:text-2xl prose-h3:mt-6 prose-h3:mb-3
              prose-p:text-dark/80 prose-p:leading-relaxed prose-p:mb-4
              prose-ul:my-4 prose-ul:list-disc prose-ul:pl-6
              prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-6
              prose-li:text-dark/80 prose-li:mb-2
              prose-strong:text-primary prose-strong:font-semibold"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </div>
    </div>
  );
}

// BLOG SECTION
function Blog() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="blog"
        ref={sectionRef}
        className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
      >
        <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4 text-center">
          {t.blog.title}
        </h2>
        <p className="text-dark/70 text-xl text-center mb-16 max-w-3xl mx-auto">
          {t.blog.subtitle}
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {t.blog.posts.map((post, index) => (
            <article
              key={index}
              className="blog-card group bg-background rounded-[2rem] overflow-hidden border border-primary/10 hover:border-primary/30 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 rounded-full bg-accent text-white text-xs font-heading font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4 text-dark/50" />
                  <span className="text-sm text-dark/60 font-mono">{post.date}</span>
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3 text-primary group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-dark/70 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <button className="flex items-center gap-2 text-accent font-heading font-semibold hover:gap-4 transition-all duration-300">
                  {t.blog.readMore}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Modal */}
      {selectedPost && (
        <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </>
  );
}

// CONTACT SECTION
function Contact() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-item',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="info"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16 contact-item">
        <h2 className="font-heading font-bold text-4xl md:text-6xl mb-4">
          {t.contact.title}
        </h2>
        <p className="text-dark/70 text-xl max-w-2xl mx-auto">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="contact-item bg-background rounded-[2rem] p-8 border border-primary/10 text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-accent" />
            </div>
            <p className="text-dark/60 text-sm mb-2">Email</p>
            <a href={`mailto:${t.contact.info.email}`} className="text-primary text-lg font-heading font-semibold hover:text-accent transition-colors">
              {t.contact.info.email}
            </a>
          </div>

          <div className="contact-item bg-background rounded-[2rem] p-8 border border-primary/10 text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-accent" />
            </div>
            <p className="text-dark/60 text-sm mb-2">Phone</p>
            <a href={`tel:${t.contact.info.phone}`} className="text-primary text-lg font-heading font-semibold hover:text-accent transition-colors">
              {t.contact.info.phone}
            </a>
          </div>

          <div className="contact-item bg-background rounded-[2rem] p-8 border border-primary/10 text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-accent" />
            </div>
            <p className="text-dark/60 text-sm mb-2">Location</p>
            <p className="text-primary text-lg font-heading font-semibold">
              {t.contact.info.address}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// FOOTER
function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-dark text-white rounded-t-[4rem] px-8 md:px-16 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="font-heading font-bold text-2xl mb-4">
              {t.footer.brand}
            </div>
            <p className="text-white/60">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-4">{t.footer.services}</h4>
            <ul className="space-y-2 text-white/60">
              {t.footer.servicesList.map((service, i) => (
                <li key={i}>
                  <a href="#" className="link-lift hover:text-accent">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-4">{t.footer.company}</h4>
            <ul className="space-y-2 text-white/60">
              {t.footer.companyList.map((item, i) => (
                <li key={i}>
                  <a href="#" className="link-lift hover:text-accent">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-4">{t.footer.legal}</h4>
            <ul className="space-y-2 text-white/60">
              {t.footer.legalList.map((item, i) => (
                <li key={i}>
                  <a href="#" className="link-lift hover:text-accent">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-mono text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-white/60">{t.footer.status}</span>
          </div>
          <div className="text-white/40 text-sm">
            {t.footer.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}

// MAIN APP CONTENT
function AppContent() {
  return (
    <div className="overflow-x-hidden relative">
      <AntigravityParticles />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Stats />
        <RealResults />
        <Services />
        <Comparison />
        <ProcessSteps />
        <Impact />
        <WhyNow />
        <WhoIsThisFor />
        <Pricing />
        <FAQ />
        <Blog />
        <FreeAnalysis />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

// MAIN APP WITH LANGUAGE PROVIDER
function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
