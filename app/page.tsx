"use client";

import { useEffect, useState, useRef } from "react";

// ============ ВСЕ СТИЛИ ТУТ ============
const styles = `
:root{
  --accent:#C2410C;
  --accent-dark:#9A3412;
  --accent-10:rgba(194,65,12,.10);
  --accent-18:rgba(194,65,12,.18);
  --accent-30:rgba(194,65,12,.30);

  --ink:#111827;
  --ink-2:#374151;
  --muted:#6B7280;
  --faint:#9CA3AF;

  --line:#E5E7EB;
  --line-2:#D1D5DB;
  --gray-bg:#F3F4F6;
  --soft-bg:#F9FAFB;

  --err:#B91C1C;
  --ok:#15803D;

  --r:6px;
  --header-h:58px;
}

*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{
  margin:0;
  background:#FFFFFF;
  color:var(--ink);
  font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;
  font-size:16px;
  font-weight:400;
  line-height:1.55;
  -webkit-font-smoothing:antialiased;
}
img,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit}
h1,h2,h3,h4,p{margin:0}
::selection{background:var(--accent-18)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

.sr-only{
  position:absolute;width:1px;height:1px;padding:0;margin:-1px;
  overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;
}

.container{
  width:100%;
  max-width:1160px;
  margin:0 auto;
  padding:0 20px;
}
main section{scroll-margin-top:70px}

.js [data-reveal]{opacity:0;transition:opacity .4s ease}
.js [data-reveal].visible{opacity:1}

@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .js [data-reveal]{opacity:1;transition:none}
  *{transition:none !important}
}

.eyebrow{
  display:flex;
  align-items:center;
  gap:12px;
  font-size:12px;
  font-weight:500;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:var(--faint);
  margin-bottom:20px;
}
.eyebrow::before{
  content:"";
  width:28px;
  height:2px;
  background:var(--accent);
  flex:0 0 auto;
}

.section-title{
  font-size:28px;
  font-weight:700;
  line-height:1.15;
  letter-spacing:-.025em;
  color:var(--ink);
  max-width:20ch;
}
.section-lead{
  margin-top:18px;
  font-size:16px;
  color:var(--muted);
  max-width:70ch;
}
.section-head{margin-bottom:36px}

.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  border:1px solid transparent;
  border-radius:var(--r);
  font-size:15px;
  font-weight:500;
  letter-spacing:-.005em;
  cursor:pointer;
  background:var(--accent);
  color:#fff;
  padding:14px 24px;
  transition:background-color .15s linear;
}
.btn:hover{background:var(--accent-dark)}
.btn--sm{padding:10px 20px;font-size:14px}
.btn--block{width:100%;padding:16px 24px;font-size:16px}

.link-quiet{
  font-size:15px;
  color:var(--muted);
  border-bottom:1px solid transparent;
  transition:color .15s linear,border-color .15s linear;
}
.link-quiet:hover{color:var(--ink);border-bottom-color:var(--line-2)}

/* HEADER */
.site-header{
  position:fixed;
  top:0;left:0;right:0;
  z-index:40;
  background:#fff;
  height:var(--header-h);
  display:flex;
  align-items:center;
  transition:box-shadow .15s linear;
}
.site-header.is-scrolled{box-shadow:0 1px 3px rgba(0,0,0,.05)}
.header__inner{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
}
.logo{
  font-size:17px;
  font-weight:700;
  letter-spacing:-.02em;
  color:var(--ink);
  white-space:nowrap;
}
.logo span{color:var(--accent)}

.nav-desktop{display:none}
.burger{
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:5px;
  width:40px;height:40px;
  margin-right:-8px;
  padding:0 8px;
  background:none;
  border:0;
  cursor:pointer;
}
.burger span{display:block;height:1.5px;width:100%;background:var(--ink)}

.menu-overlay{
  display:none;
  position:fixed;
  inset:0;
  z-index:50;
  background:rgba(17,24,39,.42);
}
.menu-overlay.is-open{display:block}
.mobile-menu{
  display:none;
  position:fixed;
  top:0;left:0;bottom:0;
  z-index:51;
  width:82%;
  max-width:320px;
  background:#fff;
  border-right:1px solid var(--line);
  padding:22px 24px 32px;
  overflow-y:auto;
}
.mobile-menu.is-open{display:block}
.mobile-menu__top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  margin-bottom:32px;
}
.mobile-menu__close{
  background:none;border:0;padding:6px;margin-right:-6px;cursor:pointer;color:var(--muted);
}
.mobile-menu nav{display:flex;flex-direction:column}
.mobile-menu nav a{
  padding:14px 0;
  font-size:17px;
  font-weight:500;
  border-bottom:1px solid var(--line);
  color:var(--ink);
}
.mobile-menu .btn{margin-top:24px;width:100%}
body.is-locked{overflow:hidden}

/* HERO */
.hero{
  background:#fff;
  padding:calc(var(--header-h) + 80px) 0 48px;
}
.hero h1{
  font-size:36px;
  line-height:1.1;
  letter-spacing:-.035em;
  font-weight:400;
}
.hero h1 span{display:block}
.hero h1 .accent{font-weight:700;color:var(--accent)}
.hero__lead{
  margin-top:22px;
  font-size:17px;
  line-height:1.5;
  color:var(--muted);
  max-width:44ch;
}
.hero__actions{
  margin-top:32px;
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  gap:18px;
}
.hero__visual{margin-top:56px}
.fig{
  position:relative;
  width:100%;
  max-width:460px;
  aspect-ratio:1 / .82;
}
.fig__rect{position:absolute;display:block}
.fig__rect--a{left:0;top:5%;width:62%;height:38%;background:var(--accent-10)}
.fig__rect--b{right:3%;top:20%;width:30%;height:64%;background:var(--accent-18)}
.fig__rect--c{left:25%;bottom:3%;width:26%;height:27%;background:var(--accent-30)}
.fig__line{position:absolute;display:block}
.fig__line--h{left:0;right:0;top:62%;height:1px;background:rgba(194,65,12,.45)}
.fig__line--v{top:0;bottom:0;left:34%;width:1px;background:rgba(194,65,12,.3)}
.fig__dot{
  position:absolute;display:block;
  right:9%;bottom:2%;
  width:12px;height:12px;
  background:var(--accent);
}

/* SKILLS */
.skills{background:var(--gray-bg);padding:64px 0}
.cards{
  display:grid;
  grid-template-columns:1fr;
  gap:24px;
}
.card{
  background:#fff;
  border:1px solid var(--line);
  border-radius:var(--r);
  padding:28px;
  box-shadow:0 1px 2px rgba(17,24,39,.03);
  transition:border-color .15s linear;
}
.card:hover{border-color:var(--accent)}
.card__icon{color:var(--accent);margin-bottom:20px}
.card__icon svg{width:24px;height:24px}
.card h3{
  font-size:18px;
  font-weight:600;
  letter-spacing:-.015em;
  line-height:1.3;
  margin-bottom:10px;
}
.card p{font-size:15px;color:var(--muted);line-height:1.55}

/* RESULT */
.result{background:#fff;padding:64px 0}
.compare-list{margin-top:8px}
.compare{
  padding:28px 0 32px;
  border-top:1px solid var(--line);
}
.compare:last-child{border-bottom:1px solid var(--line)}
.compare__head{
  display:flex;
  align-items:baseline;
  gap:14px;
  margin-bottom:18px;
}
.compare__num{
  font-size:13px;
  font-weight:500;
  color:var(--accent);
  font-variant-numeric:tabular-nums;
  letter-spacing:.04em;
}
.compare__head h3{
  font-size:19px;
  font-weight:600;
  letter-spacing:-.015em;
}
.pair{
  display:grid;
  grid-template-columns:1fr;
}
.pane{
  border:1px solid var(--line);
  border-radius:var(--r);
  padding:20px;
}
.pane__label{
  display:flex;
  align-items:center;
  gap:8px;
  font-size:11px;
  font-weight:600;
  letter-spacing:.12em;
  text-transform:uppercase;
  margin-bottom:10px;
}
.pane__label svg{width:15px;height:15px;flex:0 0 auto}
.pane p{font-size:15px;line-height:1.55}
.pane--before{background:var(--soft-bg)}
.pane--before .pane__label{color:var(--faint)}
.pane--before p{color:var(--faint)}
.pane--after{background:#fff;border-color:var(--accent)}
.pane--after .pane__label{color:var(--accent)}
.pane--after p{color:var(--ink)}
.pair__sep{
  height:1px;
  background:var(--line);
  margin:16px 20% 16px 20%;
}
.pair__sep svg{display:none}

/* PROGRAM */
.program{background:var(--gray-bg);padding:64px 0}
.module{
  background:#fff;
  border:1px solid var(--line);
  border-radius:var(--r);
  padding:0;
  margin-bottom:20px;
  overflow:hidden;
}
.module:last-child{margin-bottom:0}
.module__head{
  display:grid;
  grid-template-columns:auto 1fr auto;
  align-items:start;
  gap:18px;
  width:100%;
  padding:24px;
  background:#fff;
  border:0;
  text-align:left;
  cursor:pointer;
}
.module__num{
  font-size:28px;
  font-weight:600;
  line-height:1;
  color:var(--accent);
  letter-spacing:-.03em;
  font-variant-numeric:tabular-nums;
  padding-top:2px;
}
.module__title{
  font-size:18px;
  font-weight:600;
  letter-spacing:-.015em;
  line-height:1.3;
}
.module__sub{
  margin-top:6px;
  font-size:14px;
  color:var(--muted);
  line-height:1.5;
}
.module__chevron{
  color:var(--faint);
  padding-top:6px;
  transition:transform .2s ease;
}
.module__chevron svg{width:18px;height:18px}
.module.is-open .module__chevron{transform:rotate(180deg)}
.module__panel{
  max-height:0;
  overflow:hidden;
  transition:max-height .3s ease;
}
.module__inner{padding:0 24px 24px}
.topic{
  padding-top:22px;
  margin-top:22px;
  border-top:1px solid var(--line);
}
.topic:first-child{margin-top:0;padding-top:0;border-top:0}
.topic h4{
  font-size:16px;
  font-weight:600;
  letter-spacing:-.01em;
  margin-bottom:8px;
}
.topic p{font-size:15px;color:var(--ink-2);line-height:1.6}
.topic .tools{
  margin-top:10px;
  font-size:13.5px;
  font-style:italic;
  color:var(--faint);
  line-height:1.5;
}
.plate{
  margin-top:22px;
  padding:16px;
  border-radius:4px;
  border:1px solid var(--line);
}
.plate__label{
  font-size:11px;
  font-weight:600;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:var(--muted);
  margin-bottom:8px;
}
.plate p{font-size:14.5px;line-height:1.6;color:var(--ink-2)}
.plate--project{background:var(--gray-bg)}
.plate--outcome{background:#fff;border-color:var(--accent)}
.plate--outcome .plate__label{color:var(--accent)}
.plate--outcome p{color:var(--ink)}

/* CTA */
.cta{background:#fff;padding:64px 0}
.cta .section-head{text-align:left}
.form{
  max-width:480px;
  margin-top:32px;
}
.form__row{margin-bottom:12px}
.form input{
  width:100%;
  font-family:inherit;
  font-size:16px;
  color:var(--ink);
  background:#fff;
  border:1px solid var(--line-2);
  border-radius:var(--r);
  padding:14px;
  transition:border-color .15s linear;
}
.form input::placeholder{color:var(--faint)}
.form input:hover{border-color:#9CA3AF}
.form input:focus{outline:none;border-color:var(--accent)}
.form input.is-invalid{border-color:var(--err)}
.form .btn{margin-top:8px}
.form__note{
  margin-top:14px;
  font-size:13px;
  color:var(--faint);
  line-height:1.5;
}
.form__success{
  margin-top:16px;
  font-size:15px;
  font-weight:500;
  color:var(--ok);
}

/* FOOTER */
.site-footer{background:var(--gray-bg);padding:40px 0}
.footer__grid{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:32px 24px;
}
.footer__col h4{
  font-size:11px;
  font-weight:600;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:var(--faint);
  margin-bottom:14px;
}
.footer__col ul{list-style:none;margin:0;padding:0}
.footer__col li{margin-bottom:10px}
.footer__col a{
  font-size:14px;
  color:var(--muted);
  transition:color .15s linear;
}
.footer__col a:hover{color:var(--ink)}
.footer__copy{
  margin-top:12px;
  font-size:13px;
  color:var(--faint);
}
.socials{display:flex;gap:16px}
.socials a{color:var(--faint);transition:color .15s linear}
.socials a:hover{color:var(--accent)}
.socials svg{width:22px;height:22px}
.footer__bottom{
  margin-top:36px;
  padding-top:20px;
  border-top:1px solid var(--line-2);
  font-size:12.5px;
  color:var(--faint);
  display:flex;
  flex-wrap:wrap;
  gap:6px 18px;
  justify-content:space-between;
}

/* TABLET */
@media (min-width:640px){
  .container{padding:0 28px}
  .section-title{font-size:32px}
  .hero h1{font-size:46px}
  .hero__lead{font-size:19px}
  .hero__actions{flex-direction:row;align-items:center;gap:26px}
  .cards{grid-template-columns:repeat(2,1fr)}
  .pair{
    grid-template-columns:1fr 56px 1fr;
    align-items:stretch;
  }
  .pair__sep{
    height:auto;background:none;margin:0;
    display:flex;align-items:center;justify-content:center;
    color:var(--faint);
  }
  .pair__sep svg{display:block;width:22px;height:22px}
  .footer__grid{grid-template-columns:repeat(4,1fr)}
}

/* DESKTOP */
@media (min-width:1024px){
  :root{--header-h:68px}
  .container{padding:0 40px}
  .nav-desktop{
    display:flex;
    align-items:center;
    gap:36px;
  }
  .nav-desktop a{
    font-size:15px;
    font-weight:500;
    color:var(--ink-2);
    transition:color .15s linear;
  }
  .nav-desktop a:hover{color:var(--accent)}
  .nav-desktop .btn{color:#fff}
  .nav-desktop .btn:hover{color:#fff}
  .burger{display:none}
  .logo{font-size:18px}
  .hero{padding:calc(var(--header-h) + 120px) 0 80px}
  .hero .container{
    display:grid;
    grid-template-columns:1.05fr .95fr;
    gap:72px;
    align-items:center;
  }
  .hero h1{font-size:56px}
  .hero__visual{margin-top:0;justify-self:end;width:100%}
  .fig{margin-left:auto}
  .skills,.result,.program,.cta{padding:80px 0}
  .section-title{font-size:36px}
  .section-lead{font-size:17px}
  .section-head{margin-bottom:48px}
  .cards{grid-template-columns:repeat(3,1fr)}
  .compare{padding:32px 0 36px}
  .compare__head{margin-bottom:20px}
  .module__head{
    grid-template-columns:auto 1fr auto;
    gap:28px;
    padding:24px 28px;
    align-items:center;
  }
  .module__num{font-size:40px;padding-top:0}
  .module__title{font-size:20px}
  .module__inner{padding:0 28px 28px;max-width:900px}
  .cta__grid{
    display:grid;
    grid-template-columns:1fr 480px;
    gap:80px;
    align-items:start;
  }
  .cta .form{margin-top:0}
}
`;

// ============ ОСНОВНОЙ КОМПОНЕНТ ============
export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openModule, setOpenModule] = useState<number | null>(1);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
  }>({});

  const moduleRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // ===== HEADER SCROLL =====
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ===== MENU =====
  useEffect(() => {
    document.body.classList.toggle("is-locked", menuOpen);
  }, [menuOpen]);

  // ===== REVEAL ANIMATION =====
  useEffect(() => {
    document.documentElement.classList.add("js");
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // ===== ACCORDION =====
  useEffect(() => {
    const recalc = () => {
      Object.keys(moduleRefs.current).forEach((key) => {
        const id = parseInt(key);
        const panel = moduleRefs.current[id];
        if (panel) {
          const mod = panel.closest(".module");
          if (mod?.classList.contains("is-open")) {
            panel.style.maxHeight = panel.scrollHeight + "px";
          }
        }
      });
    };
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  const toggleModule = (id: number) => {
    const newOpen = openModule === id ? null : id;
    setOpenModule(newOpen);

    setTimeout(() => {
      const panel = moduleRefs.current[id];
      if (panel) {
        if (newOpen === id) {
          panel.style.maxHeight = panel.scrollHeight + "px";
        } else {
          panel.style.maxHeight = "0px";
        }
      }
    }, 10);
  };

  // ===== FORM =====
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.querySelector<HTMLInputElement>("#f-name");
    const email = form.querySelector<HTMLInputElement>("#f-email");
    const errors: { name?: string; email?: string } = {};

    if (!name?.value.trim()) {
      errors.name = "Имя обязательно";
      name?.classList.add("is-invalid");
    } else {
      name?.classList.remove("is-invalid");
    }

    if (!email?.value.trim() || !email.value.includes("@")) {
      errors.email = "Введите корректный email";
      email?.classList.add("is-invalid");
    } else {
      email?.classList.remove("is-invalid");
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormSuccess(true);
    setFormErrors({});
    form.reset();
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      {/* HEADER */}
      <header
        className={`site-header ${isScrolled ? "is-scrolled" : ""}`}
        id="header"
      >
        <div className="container header__inner">
          <a href="#top" className="logo">
            AI Analyst
          </a>

          <nav className="nav-desktop" aria-label="Основная навигация">
            <a href="#program">Программа</a>
            <a href="#skills">Навыки</a>
            <a href="#result">Результат</a>
            <a href="#signup" className="btn btn--sm">
              Записаться
            </a>
          </nav>

          <button
            className="burger"
            id="burger"
            type="button"
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div
        className={`menu-overlay ${menuOpen ? "is-open" : ""}`}
        id="menu-overlay"
        onClick={() => setMenuOpen(false)}
      />

      <aside
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        id="mobile-menu"
        aria-label="Мобильное меню"
      >
        <div className="mobile-menu__top">
          <span className="logo">AI Analyst</span>
          <button
            className="mobile-menu__close"
            id="menu-close"
            type="button"
            aria-label="Закрыть меню"
            onClick={() => setMenuOpen(false)}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Меню">
          <a href="#program" onClick={() => setMenuOpen(false)}>
            Программа
          </a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Навыки
          </a>
          <a href="#result" onClick={() => setMenuOpen(false)}>
            Результат
          </a>
        </nav>
        <a href="#signup" className="btn" onClick={() => setMenuOpen(false)}>
          Записаться
        </a>
      </aside>

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div className="container">
            <div data-reveal>
              <p className="eyebrow">Практический курс</p>
              <h1>
                <span>AI-Driven Analyst:</span>
                <span className="accent">От промпта до агента</span>
              </h1>
              <p className="hero__lead">
                Станьте архитектором аналитических решений. Сократите рутину в 2
                раза, создавайте self-service инструменты для бизнеса.
              </p>
              <div className="hero__actions">
                <a href="#signup" className="btn">
                  Записаться на курс
                </a>
                <a href="#program" className="link-quiet">
                  Смотреть программу ↓
                </a>
              </div>
            </div>

            <div className="hero__visual" data-reveal aria-hidden="true">
              <div className="fig">
                <span className="fig__rect fig__rect--a"></span>
                <span className="fig__rect fig__rect--b"></span>
                <span className="fig__rect fig__rect--c"></span>
                <span className="fig__line fig__line--h"></span>
                <span className="fig__line fig__line--v"></span>
                <span className="fig__dot"></span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills" id="skills">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="eyebrow">Навыки</p>
              <h2 className="section-title">6 компетенций после курса</h2>
            </div>

            <div className="cards">
              <article className="card">
                <div className="card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="2.5" width="6" height="5" rx="1" />
                    <rect x="2.5" y="16.5" width="6" height="5" rx="1" />
                    <rect x="15.5" y="16.5" width="6" height="5" rx="1" />
                    <path d="M12 7.5v4.5M5.5 16.5V12h13v4.5" />
                  </svg>
                </div>
                <h3>AI Engineering &amp; Architecture</h3>
                <p>
                  Глубокое понимание работы LLM (Context window, Tokens,
                  Temperature). Проектирование цепочек (Chains) и агентных
                  систем.
                </p>
              </article>

              <article className="card">
                <div className="card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="4" width="19" height="16" rx="1.5" />
                    <path d="M6.5 10l2.5 2-2.5 2M12.5 14H17" />
                  </svg>
                </div>
                <h3>Prompt Engineering 2.0</h3>
                <p>
                  Работа с Chain-of-Thought, Few-Shot промптингом, получение
                  строго структурированных данных (JSON) от нейросети.
                </p>
              </article>

              <article className="card">
                <div className="card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8.5 4C6.5 4 6 5 6 7s-.5 3.5-2 4c1.5.5 2 1 2 3s.5 3 2.5 3" />
                    <path d="M15.5 4c2 0 2.5 1 2.5 3s.5 3.5 2 4c-1.5.5-2 1-2 3s-.5 3-2.5 3" />
                    <path d="M13.2 9l-2.4 6" />
                  </svg>
                </div>
                <h3>Python for AI</h3>
                <p>
                  Использование библиотек LangChain, LangGraph, Pydantic
                  (Instructor) для создания надёжных приложений.
                </p>
              </article>

              <article className="card">
                <div className="card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <ellipse cx="10" cy="5" rx="7" ry="2.5" />
                    <path d="M3 5v6c0 1.35 2.9 2.45 6.6 2.5" />
                    <path d="M3 11v5c0 1.4 3.1 2.5 7 2.5h.6" />
                    <circle cx="16.8" cy="15" r="3.6" />
                    <path d="M19.5 17.7L22 20.2" />
                  </svg>
                </div>
                <h3>RAG (Retrieval Augmented Generation)</h3>
                <p>
                  Построение систем поиска по базе знаний с использованием
                  векторных баз данных (ChromaDB/Qdrant) и эмбеддингов.
                </p>
              </article>

              <article className="card">
                <div className="card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="5" cy="6" r="2.5" />
                    <circle cx="5" cy="18" r="2.5" />
                    <circle cx="19" cy="12" r="2.5" />
                    <path d="M7.5 6h3.8c1.4 0 2.2.7 2.8 1.7L16.4 11" />
                    <path d="M7.5 18h3.8c1.4 0 2.2-.7 2.8-1.7L16.4 13" />
                  </svg>
                </div>
                <h3>Low-Code Automation (n8n)</h3>
                <p>
                  Настройка ETL-процессов, вебхуков и интеграций (Telegram,
                  Google Sheets, Slack, Databases) без привлечения
                  бэкенд-разработчиков.
                </p>
              </article>

              <article className="card">
                <div className="card__icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 20.5h18" />
                    <rect x="4" y="11" width="3.6" height="6.5" rx=".5" />
                    <rect x="10.2" y="6" width="3.6" height="11.5" rx=".5" />
                    <rect x="16.4" y="8.5" width="3.6" height="9" rx=".5" />
                    <path d="M4 3.5h4M6 1.5v4" />
                  </svg>
                </div>
                <h3>Data Processing with AI</h3>
                <p>
                  Автоматическая чистка данных и генерация кода для аналитики
                  (Code Interpreter pattern).
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* RESULT */}
        <section className="result" id="result">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="eyebrow">Результат</p>
              <h2 className="section-title">Результат, который вы получите</h2>
              <p className="section-lead">
                Вы перестанете быть просто исполнителем запросов и станете
                архитектором аналитических решений. Сократите время на рутину
                минимум в 2 раза и сможете создавать инструменты
                самообслуживания для заказчиков.
              </p>
            </div>

            <div className="compare-list">
              {[
                {
                  num: "01",
                  title: "Написание SQL/Python",
                  before:
                    "Трата времени на синтаксис, гугление ошибок, оптимизацию сложных запросов вручную.",
                  after:
                    "Генерация + Ревью: модель пишет 90% кода, вы только валидируете логику. Скорость x3.",
                },
                {
                  num: "02",
                  title: "Ad-hoc запросы",
                  before:
                    "«Почему метрика упала?» — 2–4 часа ручного копания в логах и дашбордах.",
                  after:
                    "AI-Ассистент: запуск скрипта/агента, который сам проверяет основные разрезы, релизы и алерты, выдавая гипотезы за 5 минут.",
                },
                {
                  num: "03",
                  title: "Анализ текстов",
                  before:
                    "Ручная разметка 1000 отзывов в Excel или игнорирование качественных данных из-за трудоёмкости.",
                  after:
                    "NLP-Пайплайн: автоматическая кластеризация болей пользователей, сентимент-анализ и тегирование тикетов через API за минуты.",
                },
                {
                  num: "04",
                  title: "База знаний",
                  before:
                    "Поиск формул метрик и логики легаси-кода по разрозненным страницам Confluence/Wiki.",
                  after:
                    "RAG-Бот: вопрос «Как мы считаем LTV?» — мгновенный ответ со ссылкой на источник в документации.",
                },
                {
                  num: "05",
                  title: "Инструменты",
                  before:
                    "Ожидание разработки бэкенда месяцами, чтобы сделать простой бот для отдела продаж.",
                  after:
                    "n8n + Python: сборка рабочего бота с подключением к БД за один вечер своими силами.",
                },
              ].map((item, index) => (
                <div className="compare" key={index}>
                  <div className="compare__head">
                    <span className="compare__num">{item.num}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <div className="pair">
                    <div className="pane pane--before">
                      <div className="pane__label">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                        </svg>
                        До
                      </div>
                      <p>{item.before}</p>
                    </div>
                    <div className="pair__sep">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 12h15M13.5 6.5L19.5 12l-6 5.5" />
                      </svg>
                    </div>
                    <div className="pane pane--after">
                      <div className="pane__label">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 12.5l5 5L20 6.5" />
                        </svg>
                        После
                      </div>
                      <p>{item.after}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROGRAM */}
        <section className="program" id="program">
          <div className="container" data-reveal>
            <div className="section-head">
              <p className="eyebrow">Программа</p>
              <h2 className="section-title">
                Программа: от фундамента до автономных агентов
              </h2>
              <p className="section-lead">Курс разбит на 3 модуля</p>
            </div>

            {[
              {
                id: 1,
                title: "Основы AI-инжиниринга",
                sub: "Промптинг как код, ускорение разработки и NLP для неструктурированных данных",
                topics: [
                  {
                    title: "Продвинутый промптинг и API",
                    text: "Научитесь работать с LLM как разработчик, а не пользователь чата. Освоите техники Zero-shot/Few-shot и Chain of Thought. Главное — научитесь получать от модели не просто бессвязный ответ, а валидный JSON для встройки в свои пайплайны.",
                    tools:
                      "Инструменты: OpenAI/Anthropic API, Pydantic (Instructor), Prompt Chaining.",
                  },
                  {
                    title: "Code Interpreter и ускорение разработки",
                    text: "Настроите среду (IDE) так, чтобы писать SQL и Python код в 2-3 раза быстрее. Научитесь создавать скрипты, где AI сам пишет код для анализа данных, исполняет его и интерпретирует результаты (Code Interpreter pattern).",
                    tools: "Инструменты: Cursor IDE, PandasAI concept.",
                  },
                  {
                    title: "NLP для неструктурированных данных",
                    text: "Автоматизируете обработку текстовых данных без обучения сложных ML-моделей. Настроите процессы чистки «грязных» датасетов (исправление опечаток, унификация категорий) и классификации отзывов/тикетов.",
                    tools: "Инструменты: Scikit-LLM, Tokenizers, Embeddings.",
                  },
                ],
                project:
                  "«AI Data Cleaner & Parser» — Скрипт на Python, который берёт на вход «грязный» файл (CSV/Excel с опечатками и пропусками), автоматически чистит его с помощью LLM, классифицирует текстовые поля и выдаёт готовый к анализу датасет.",
                outcome:
                  "Сократите время на написание кода и SQL-запросов на 50%. Сможете программно обрабатывать тысячи строк текста, превращая их в аналитику за минуты.",
              },
              {
                id: 2,
                title: "RAG-архитектуры и интеграции",
                sub: "Базы знаний, low-code оркестрация и вызов инструментов моделью",
                topics: [
                  {
                    title: "Построение RAG (Базы знаний)",
                    text: "Разберётесь, как работает семантический поиск. Создадите систему, которая ищет ответы в вашей корпоративной документации (Wiki, Confluence), избегая галлюцинаций, и выдаёт ссылки на источники.",
                    tools:
                      "Инструменты: Vector DBs (Chroma/Qdrant), Embeddings, Ragas (evals), LangChain.",
                  },
                  {
                    title: "Low-code оркестрация в n8n",
                    text: "Научитесь связывать сервисы между собой без написания бэкенда. Настроите цепочки: поступление данных (Webhook) → обработка AI → отправка отчёта (Telegram/Email).",
                    tools:
                      "Инструменты: n8n, Telegram Bot API, Google Sheets Integration.",
                  },
                  {
                    title: "Function Calling (Использование инструментов)",
                    text: "Научите модель «выходить в мир»: определять намерения пользователя и самостоятельно вызывать нужные функции (например, «посчитай метрику» или «заведи задачу в трекере»).",
                    tools:
                      "Инструменты: OpenAI Function Calling, LangChain Tools.",
                  },
                ],
                project:
                  "«Smart Corporate Bot» — Телеграм-бот, подключённый к вашей базе знаний или базе данных. Умеет отвечать на вопросы по документации («Как считается Retention?») или присылать простые метрики по запросу.",
                outcome:
                  "Сможете создавать инструменты самообслуживания (Self-service) для заказчиков. Перестанете быть единственным «окном» для ответов на базовые вопросы по данным и процессам.",
              },
              {
                id: 3,
                title: "Автономные агенты и продукты",
                sub: "Мультиагентные графы, MCP и упаковка решений в готовый продукт",
                topics: [
                  {
                    title: "Мультиагентные системы (Multi-Agent Systems)",
                    text: "Перейдёте от линейных скриптов к графам. Спроектируете систему, где несколько AI-агентов (Аналитик, Критик, Кодер) взаимодействуют друг с другом для решения сложной задачи.",
                    tools:
                      "Инструменты: LangGraph, State Management, Human-in-the-loop.",
                  },
                  {
                    title: "MCP и современные интеграции",
                    text: "Изучите новый стандарт Model Context Protocol. Научитесь безопасно подключать LLM к локальным файлам компьютера и десктопным приложениям.",
                    tools:
                      "Инструменты: Model Context Protocol (MCP), Claude Desktop.",
                  },
                  {
                    title: "Деплой и упаковка продукта",
                    text: "Научитесь превращать свои скрипты в полноценные веб-приложения для коллег. Разберёте базовые принципы развертывания AI-сервисов.",
                    tools: "Инструменты: Streamlit / Gradio, Docker basics.",
                  },
                ],
                project:
                  "«Автономный AI-аналитик» — Полноценное приложение (веб-интерфейс или бот), которое реализует сложный бизнес-сценарий. Например: мониторинг конкурентов (сбор данных → анализ → отчёт) или анализ причин падения метрик с генерацией гипотез.",
                outcome:
                  "Владеете самым актуальным стеком на стыке с AI. Умеете создавать законченные микро-продукты, которые можно продемонстрировать стейкхолдерам или положить в портфолио.",
              },
            ].map((mod) => (
              <article
                key={mod.id}
                className={`module ${openModule === mod.id ? "is-open" : ""}`}
                data-module
              >
                <h3>
                  <button
                    className="module__head"
                    type="button"
                    aria-expanded={openModule === mod.id}
                    aria-controls={`panel-${mod.id}`}
                    onClick={() => toggleModule(mod.id)}
                  >
                    <span className="module__num">
                      {String(mod.id).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="module__title">{mod.title}</span>
                      <span className="module__sub">{mod.sub}</span>
                    </span>
                    <span className="module__chevron">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 9l7 7 7-7" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  className="module__panel"
                  id={`panel-${mod.id}`}
                  ref={(el) => {
                    moduleRefs.current[mod.id] = el;
                  }}
                  style={{ maxHeight: openModule === mod.id ? "auto" : "0px" }}
                >
                  <div className="module__inner">
                    {mod.topics.map((topic, i) => (
                      <div className="topic" key={i}>
                        <h4>{topic.title}</h4>
                        <p>{topic.text}</p>
                        <p className="tools">{topic.tools}</p>
                      </div>
                    ))}

                    <div className="plate plate--project">
                      <div className="plate__label">Проект модуля</div>
                      <p>{mod.project}</p>
                    </div>

                    <div className="plate plate--outcome">
                      <div className="plate__label">Результат модуля</div>
                      <p>{mod.outcome}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta" id="signup">
          <div className="container" data-reveal>
            <div className="cta__grid">
              <div className="section-head">
                <p className="eyebrow">Заявка</p>
                <h2 className="section-title">
                  Готовы стать AI-Driven Analyst?
                </h2>
                <p className="section-lead">
                  Оставьте заявку — мы пришлём программу и условия старта
                  ближайшего потока.
                </p>
              </div>

              <form
                className="form"
                id="signup-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="form__row">
                  <label className="sr-only" htmlFor="f-name">
                    Имя
                  </label>
                  <input
                    type="text"
                    id="f-name"
                    name="name"
                    placeholder="Имя"
                    autoComplete="name"
                  />
                </div>
                <div className="form__row">
                  <label className="sr-only" htmlFor="f-email">
                    Email
                  </label>
                  <input
                    type="email"
                    id="f-email"
                    name="email"
                    placeholder="Email"
                    autoComplete="email"
                  />
                </div>
                <div className="form__row">
                  <label className="sr-only" htmlFor="f-phone">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    id="f-phone"
                    name="phone"
                    placeholder="Телефон (необязательно)"
                    autoComplete="tel"
                  />
                </div>
                <button type="submit" className="btn btn--block">
                  Оставить заявку
                </button>
                <p className="form__note">
                  Нажимая кнопку, вы соглашаетесь с политикой
                  конфиденциальности.
                </p>
                {formSuccess && (
                  <p className="form__success" role="status" aria-live="polite">
                    Спасибо! Мы свяжемся с вами в ближайшее время
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container" data-reveal>
          <div className="footer__grid">
            <div className="footer__col">
              <span className="logo">AI Analyst</span>
              <p className="footer__copy">© {new Date().getFullYear()}</p>
            </div>

            <div className="footer__col">
              <h4>Курс</h4>
              <ul>
                <li>
                  <a href="#program">Программа</a>
                </li>
                <li>
                  <a href="#skills">Навыки</a>
                </li>
                <li>
                  <a href="#result">Результат</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4>Документы</h4>
              <ul>
                <li>
                  <a href="#">Политика конфиденциальности</a>
                </li>
                <li>
                  <a href="#">Договор-оферта</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4>Контакты</h4>
              <div className="socials">
                <a href="#" aria-label="Telegram">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21.4 4.3L2.9 11.2c-.8.3-.8 1.4.1 1.6l4.3 1.3 1.6 5c.2.7 1.1.9 1.6.3l2.3-2.8 4.4 3.2c.6.4 1.5.1 1.7-.7l3-13.6c.2-.8-.7-1.5-1.5-1.2z" />
                    <path d="M7.3 14.1L18.4 7" />
                  </svg>
                  <span className="sr-only">Telegram</span>
                </a>
                <a href="#" aria-label="YouTube">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
                    <path d="M10.2 9.4l4.6 2.6-4.6 2.6z" />
                  </svg>
                  <span className="sr-only">YouTube</span>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" />
                    <path d="M7 10.5V17" />
                    <circle cx="7" cy="7.4" r=".9" />
                    <path d="M11.2 17v-6.5M11.2 13.4c0-1.6 1-2.7 2.5-2.7s2.4 1.1 2.4 2.7V17" />
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <span>Сделано людьми, а не роботами</span>
            <span>AI Analyst — образовательный проект</span>
          </div>
        </div>
      </footer>
    </>
  );
}
