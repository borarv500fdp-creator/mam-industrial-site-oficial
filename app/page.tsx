"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X, MoveUpRight, ShieldCheck, Activity, Wrench, Factory, Phone, Mail, MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;
const services = [
  { n: "01", title: "Montagem eletromecânica", desc: "Integração de sistemas, equipamentos e estruturas com rigor dimensional e execução coordenada.", icon: Factory, span: "large", image: "photo-1581092160562-40aa08e78837" },
  { n: "02", title: "Manutenção industrial", desc: "Planos preventivos e intervenções corretivas para preservar disponibilidade, segurança e produtividade.", icon: Wrench, span: "small", image: "photo-1581092580497-e0d23cbdf1dc" },
  { n: "03", title: "Tubulações industriais", desc: "Fabricação, montagem e adequação de linhas, suportes e conexões para diferentes processos.", icon: Activity, span: "small", image: "photo-1537462715879-360eeb61a0ad" },
  { n: "04", title: "Caldeiraria pesada", desc: "Soluções sob medida em aço: fabricação, recuperação e montagem de conjuntos metálicos.", icon: ShieldCheck, span: "large", image: "photo-1504917595217-d4dc5ebe6122" }
];
const projects = [
  { id: "CASE / 001", name: "Estrutura & montagem", scope: "Montagem industrial · Estruturas", place: "Projeto demonstrativo", image: "photo-1513828583688-c52646db42da" },
  { id: "CASE / 002", name: "Sistemas de tubulação", scope: "Tubulação · Instalação", place: "Projeto demonstrativo", image: "photo-1581092160607-ee22621dd758" },
  { id: "CASE / 003", name: "Manutenção de planta", scope: "Manutenção · Confiabilidade", place: "Projeto demonstrativo", image: "photo-1581092334651-ddf26d9a09d0" }
];

function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / 1500) * 100));
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
      else window.setTimeout(() => setDone(true), 220);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <motion.div className="preloader" initial={{ y: 0 }} animate={done ? { y: "-100%" } : { y: 0 }} transition={{ duration: .9, ease }} aria-hidden="true">
    <div className="preload-top"><span>M.A.M / INDUSTRIAL SYSTEMS</span><span>EST. 20XX</span></div>
    <div className="preload-center"><motion.div className="preload-logo" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.2, ease }}>M.A.M<span>®</span></motion.div><div className="preload-progress"><span>INITIALIZING EXPERIENCE</span><strong>{String(progress).padStart(2, "0")}%</strong></div></div>
    <div className="preload-line"><i style={{ width: `${progress}%` }} /></div>
  </motion.div>;
}

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState("VER");
  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: Event) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]");
      setActive(!!target);
      if (target) setLabel(target.getAttribute("data-cursor") || "VER");
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);
  return <div className={`custom-cursor ${active ? "is-active" : ""}`} style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)` }}><span>{label}</span></div>;
}

function Counter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: .55 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame = 0; const start = performance.now(); const duration = 1600;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setCount(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);
  return <div ref={ref} className="metric"><div className="metric-value">{value === 100 ? `${count}%` : `+${count}${suffix}`}</div><div className="metric-label">{label}</div></div>;
}

function MagneticLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14 }), sy = useSpring(y, { stiffness: 180, damping: 14 });
  return <motion.a ref={ref} href={href} className={className} style={{ x: sx, y: sy }} onMouseMove={e => {
    const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .12); y.set((e.clientY - r.top - r.height / 2) * .18);
  }} onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const projectsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    const lenis = new Lenis({ lerp: .085, smoothWheel: true });
    let raf = 0;
    const run = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(run); };
    raf = requestAnimationFrame(run);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.to(".hero-image", { yPercent: 16, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".footer-wordmark", { yPercent: -12, ease: "none", scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.to(".marquee-track", { xPercent: -25, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: .6 } });
    });
    return () => { ctx.revert(); lenis.destroy(); cancelAnimationFrame(raf); };
  }, []);

  const scrollTo = (id: string) => { document.querySelector(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return <>
    <Preloader />
    <Cursor />
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#top" aria-label="M.A.M início"><span className="brand-mark">M.A.M</span><span className="brand-caption">MONTAGEM & MANUTENÇÃO<br/>INDUSTRIAL</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>SERVIÇOS</a><a href="#projetos" onClick={() => setMenuOpen(false)}>PROJETOS</a><a href="#seguranca" onClick={() => setMenuOpen(false)}>SEGURANÇA</a>
          <MagneticLink href="#contato" className="nav-cta">SOLICITAR ORÇAMENTO <ArrowUpRight size={14}/></MagneticLink>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main id="top">
        <section className="hero" ref={heroRef}>
          <div className="hero-image" />
          <div className="hero-vignette" />
          <div className="hero-meta"><span> [ SYS.01 // ENGENHARIA INDUSTRIAL ] </span><span>BRASIL · {year}</span></div>
          <div className="hero-content">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.65, duration: .8, ease }}>ENGENHARIA • EXECUÇÃO • CONFIABILIDADE</motion.div>
            <h1><span>ENGENHARIA</span><span className="outline-text">DE FORÇA.</span><span>PRECISÃO <i>ABSOLUTA.</i></span></h1>
            <motion.div className="hero-bottom" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: .9, ease }}>
              <p>Transformamos desafios industriais em soluções robustas.<br/>Planejamento técnico, execução precisa e compromisso com a operação.</p>
              <div className="hero-actions"><MagneticLink href="#servicos" className="button button-primary">EXPLORAR CAPACIDADES <ArrowUpRight size={16}/></MagneticLink><MagneticLink href="#contato" className="button button-ghost">FALAR COM A M.A.M <ArrowUpRight size={16}/></MagneticLink></div>
            </motion.div>
          </div>
          <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></div>
          <div className="hero-index">01 — 04</div>
          <motion.aside className="hero-console" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, duration: 1, ease}} aria-label="Painel de engenharia">
            <div className="console-head"><span><i className="live-dot"/> M.A.M / FIELD SYSTEM</span><span>SYS. 001</span></div>
            <div className="console-visual"><div className="console-ring ring-one"/><div className="console-ring ring-two"/><div className="console-crosshair">＋</div><div className="console-core"><Factory size={27}/></div><span className="coord coord-a">27°35′S</span><span className="coord coord-b">48°33′W</span></div>
            <div className="console-data"><div><span>DISCIPLINA</span><strong>ENGENHARIA</strong></div><div><span>ABORDAGEM</span><strong>PRECISÃO TÉCNICA</strong></div></div>
            <div className="console-foot"><span>INDUSTRIAL PERFORMANCE</span><span>● READY</span></div>
          </motion.aside>
        </section>

        <section className="marquee" aria-label="Especialidades"><div className="marquee-track">{Array.from({ length: 4 }).map((_, i) => <span key={i}>MONTAGEM INDUSTRIAL <b>•</b> CALDEIRARIA <b>•</b> TUBULAÇÃO <b>•</b> MANUTENÇÃO <b>•</b>&nbsp;</span>)}</div></section>

        <section className="system-section" aria-label="Método de trabalho">
          <div className="system-top"><span className="eyebrow">[ M.A.M / ENGINEERING METHOD ]</span><span>DO PLANEJAMENTO À ENTREGA <b>—</b> UM FLUXO INTEGRADO</span></div>
          <div className="system-grid">
            <div className="system-lead"><span className="system-index">01 / 03</span><h2>PRECISÃO<br/><em>EM CADA</em><br/>ETAPA.</h2><p>Uma abordagem técnica que conecta pessoas, processos e execução para entregar soluções industriais consistentes.</p></div>
            <div className="system-step"><span>PHASE / 01</span><div className="step-symbol"><Activity size={24}/><i/></div><h3>Diagnóstico</h3><p>Entendimento do cenário, escopo e requisitos operacionais.</p><b>01 — ANALISAR</b></div>
            <div className="system-step"><span>PHASE / 02</span><div className="step-symbol"><Wrench size={24}/><i/></div><h3>Engenharia & execução</h3><p>Planejamento de recursos e realização conforme critérios técnicos.</p><b>02 — EXECUTAR</b></div>
            <div className="system-step"><span>PHASE / 03</span><div className="step-symbol"><ShieldCheck size={24}/><i/></div><h3>Controle & entrega</h3><p>Verificações, alinhamento com o cliente e conclusão documentada.</p><b>03 — ENTREGAR</b></div>
          </div>
          <div className="system-bottom"><span>ENGINEERED FOR INDUSTRY</span><span>METHOD / QUALITY / SAFETY <i>✳</i></span></div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="section-heading"><div><span className="eyebrow">[ 01 — NOSSAS CAPACIDADES ]</span><h2>FORÇA QUE<br/><em>MOVE</em> A INDÚSTRIA.</h2></div><p className="section-intro">Soluções integradas para ambientes que exigem desempenho, segurança e precisão em cada etapa.</p></div>
          <div className="bento-grid">
            {services.map((s, i) => <motion.article key={s.n} className={`service-card ${s.span}`} data-cursor="VER" initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .8, delay: i * .08, ease }}>
              <div className="card-image" style={{ backgroundImage: `url(https://images.unsplash.com/${s.image}?auto=format&fit=crop&w=1400&q=85)` }} />
              <div className="card-overlay"/>
              <div className="card-top"><span>[ M.A.M / {s.n} ]</span><s.icon size={20}/></div>
              <div className="card-content"><h3>{s.title}</h3><p>{s.desc}</p></div><MoveUpRight className="card-arrow" size={23}/>
            </motion.article>)}
          </div>
        </section>

        <section className="field-section" aria-label="Engenharia em campo">
          <div className="field-top"><span className="eyebrow">[ M.A.M / FIELD INTELLIGENCE ]</span><span>EXECUÇÃO EM AMBIENTES DE ALTA EXIGÊNCIA <b>— 001</b></span></div>
          <div className="field-stage" data-cursor="EXPLORAR">
            <div className="field-photo" />
            <div className="field-shade" />
            <div className="field-coordinate">LAT. 27°35′ S<br/>LONG. 48°33′ W</div>
            <div className="field-center"><span>ENGINEERED TO PERFORM</span><strong>O EXTRAORDINÁRIO<br/><i>É FEITO DE PRECISÃO.</i></strong><p>Da preparação à entrega, cada detalhe importa.</p></div>
            <div className="field-side-label">INDUSTRIAL / ENGINEERING / PERFORMANCE</div>
            <div className="field-bottom"><span>FIELD OPERATIONS — M.A.M</span><span><i className="live-dot"/> VISUAL SYSTEM / ACTIVE</span></div>
            <div className="field-cross cross-a">＋</div><div className="field-cross cross-b">＋</div>
          </div>
          <div className="field-caption"><span>01 — PRESENÇA TÉCNICA</span><p>Projetos industriais exigem mais do que força de execução. Exigem leitura de cenário, coordenação e controle em cada etapa.</p><span>SCROLL / CONTINUE ↓</span></div>
        </section>

        <section className="metrics-section">
          <div className="metrics-head"><span className="eyebrow">[ 02 — NÚMEROS DE PRECISÃO ]</span><p>INDICADORES QUE REPRESENTAM<br/>NOSSO COMPROMISSO.</p></div>
          <div className="metrics-grid">
            <Counter value={12} suffix="+" label="ANOS DE EXPERIÊNCIA*"/>
            <Counter value={100} label="CONFORMIDADE E SEGURANÇA"/>
            <Counter value={350} suffix="+" label="PROJETOS ENTREGUES*"/>
            <div className="metric"><div className="metric-value">24<span className="metric-small">/7</span></div><div className="metric-label">SUPORTE TÉCNICO*</div></div>
          </div>
          <p className="metric-note">* Indicadores ilustrativos. Substituir pelos dados reais e comprováveis da M.A.M antes da publicação.</p>
        </section>

        <section className="section projects-section" id="projetos" ref={projectsRef}>
          <div className="section-heading"><div><span className="eyebrow">[ 03 — PORTFÓLIO ]</span><h2>FEITO PARA<br/><em>RESISTIR.</em></h2></div><p className="section-intro">Cada entrega é resultado de método, domínio técnico e atenção aos detalhes que sustentam a operação.</p></div>
          <div className="project-list">
            {projects.map((p, i) => <motion.article className="project-card" key={p.id} data-cursor="VER" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .9, delay: i * .12, ease }}>
              <div className="project-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=1800&q=90)` }} />
              <div className="project-shade"/>
              <div className="project-top"><span>{p.id}</span><span>CASE STUDY / 0{i + 1}</span></div>
              <div className="project-info"><div><span className="eyebrow">ESCOPO / {p.scope}</span><h3>{p.name}</h3></div><div className="project-place"><span>LOCALIZAÇÃO</span><strong>{p.place}</strong></div><ArrowUpRight className="project-link" size={28}/></div>
            </motion.article>)}
          </div>
          <p className="project-note">Imagens e cases demonstrativos. Inserir fotografias e informações de obras efetivamente realizadas pela empresa.</p>
        </section>

        <section className="safety-section" id="seguranca">
          <div className="safety-sticky"><span className="eyebrow">[ 04 — RIGOR TÉCNICO ]</span><h2>SEGURANÇA<br/>NÃO É UM<br/><em>DETALHE.</em></h2><p>É parte essencial de cada decisão, processo e entrega.</p><div className="safety-stamp"><ShieldCheck size={28}/><span>SAFETY<br/>FIRST / M.A.M</span></div></div>
          <div className="safety-content">
            <div className="safety-item"><span>01 / PROCEDIMENTOS</span><h3>Planejamento antes da execução.</h3><p>Atividades estruturadas com análise de riscos, planejamento de recursos e definição de responsabilidades para cada frente de trabalho.</p></div>
            <div className="safety-item"><span>02 / CAPACITAÇÃO</span><h3>Pessoas preparadas. Operações seguras.</h3><p>Valorizamos equipes qualificadas, orientação contínua e práticas de trabalho compatíveis com os riscos de cada atividade.</p></div>
            <div className="safety-item"><span>03 / CONFORMIDADE</span><h3>Normas como compromisso diário.</h3><p>Atuação alinhada aos requisitos aplicáveis, incluindo NR-10, NR-12 e NR-35, conforme escopo, ambiente e atividade contratada.</p></div>
            <div className="safety-item"><span>04 / QUALIDADE</span><h3>Controle em cada etapa.</h3><p>Inspeção, rastreabilidade e atenção aos padrões técnicos acordados com o cliente, do início à entrega.</p></div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-glow"/>
          <div className="contact-top"><span className="eyebrow">[ 05 — PRÓXIMO PASSO ]</span><span>VAMOS CONSTRUIR COM PRECISÃO.</span></div>
          <h2>PRONTO PARA<br/>ELEVAR O PADRÃO<br/>DA SUA <em>OPERAÇÃO?</em></h2>
          <div className="contact-bottom"><p>Conte sobre seu desafio industrial.<br/>Nossa equipe está pronta para conversar.</p><div className="contact-actions"><MagneticLink href="https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20com%20a%20M.A.M." className="button button-primary" >SOLICITAR ORÇAMENTO <ArrowUpRight size={16}/></MagneticLink><span className="contact-hint">WHATSAPP COMERCIAL · SUBSTITUIR NÚMERO</span></div></div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand"><a href="#top" className="brand-mark">M.A.M</a><p>Montagem e Manutenção Industrial.<br/>Engenharia de força. Precisão absoluta.</p></div>
          <div className="footer-col"><span>EXPLORAR</span><a href="#servicos">Serviços</a><a href="#projetos">Projetos</a><a href="#seguranca">Segurança</a></div>
          <div className="footer-col"><span>CONTATO</span><a href="https://wa.me/5500000000000">WhatsApp comercial</a><a href="mailto:contato@mamindustrial.com.br">E-mail</a><a href="#contato">Solicitar orçamento</a></div>
          <div className="footer-col"><span>LOCALIZAÇÃO</span><p>Brasil<br/>Atendimento sob consulta</p></div>
        </div>
        <div className="footer-bottom"><span>© {year} M.A.M INDUSTRIAL. TODOS OS DIREITOS RESERVADOS.</span><span>DESIGN & ENGINEERING / DIGITAL EXPERIENCE</span><a href="#top">VOLTAR AO TOPO ↑</a></div>
        <div className="footer
