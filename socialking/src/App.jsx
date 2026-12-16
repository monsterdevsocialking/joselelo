import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Menu, X, Check } from 'lucide-react';
import SwarmCursor from './components/SwarmCursor.jsx';
import TechText from './components/TechText.jsx';
import Lanyard from './components/Lanyard.jsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WA = '244940378800';
const services = [
  { n: '01', title: 'Estratégia\n& gestão', desc: 'Direcção estratégica, planeamento editorial e gestão diária da presença da marca.', tag: 'THINK FIRST', image: 'photo-1531058020387-3be344556be6' },
  { n: '02', title: 'Conteúdo\n& criação', desc: 'Ideias transformadas em conteúdos com intenção, consistência e identidade.', tag: 'MAKE IT MATTER', image: 'photo-1497366754035-f200968a6e72' },
  { n: '03', title: 'Fotografia\n& vídeo', desc: 'Imagem, movimento e narrativa visual para dar forma à personalidade da marca.', tag: 'FRAME THE STORY', image: 'photo-1492619375914-88005aa9e8fb' },
  { n: '04', title: 'Publicidade\n& tráfego', desc: 'Campanhas pagas pensadas para alcançar as pessoas certas e gerar acção.', tag: 'REACH FURTHER', image: 'photo-1558655146-9f40138edfeb' },
  { n: '05', title: 'Identidade\n& design', desc: 'Sistemas visuais que tornam a marca reconhecível em cada ponto de contacto.', tag: 'OWN YOUR SPACE', image: 'photo-1550745165-9bc0b252726f' },
  { n: '06', title: 'Influência\n& comunidade', desc: 'Relações, colaborações e conversas que aproximam marcas e pessoas.', tag: 'PEOPLE FIRST', image: 'photo-1529139574466-a303027c1d8b' },
];
const plans = [
  { name: 'PRATA', price: '249.999', unit: 'PARA COMEÇAR COM CONSISTÊNCIA', items: ['16 publicações', '4 reels', 'Gestor de conta dedicado'] },
  { name: 'OURO', price: '449.999', unit: 'PARA MARCAS EM MOVIMENTO', featured: true, items: ['20 publicações', '6 reels', '15 fotografias', 'Gestão de tráfego pago', 'Relatório quinzenal'] },
  { name: 'KING', price: '749.999', unit: 'PARA QUEM QUER IR MAIS LONGE', items: ['30 ou mais publicações', '10 vídeos', '30 fotografias', 'Campanhas com influenciadores', 'Reuniões e relatórios semanais'] },
];

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span className="eyebrow-dot" />{children}</div>;
}

function AccordionGallery() {
  const [active, setActive] = useState(1);
  const [touchMode, setTouchMode] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    const update = () => setTouchMode(window.matchMedia('(hover: none)').matches || window.innerWidth < 760);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return (
    <div className={`accordion-gallery ${touchMode ? 'is-touch' : ''}`} ref={root}>
      {services.map((item, i) => (
        <button
          className={`gallery-panel ${active === i ? 'is-active' : ''}`}
          key={item.n}
          type="button"
          onMouseEnter={() => !touchMode && setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(active === i ? (i + 1) % services.length : i)}
          aria-expanded={active === i}
        >
          <div className="panel-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1100&q=85)` }} />
          <div className="panel-shade" />
          <span className="panel-index">{item.n} / 06</span>
          <span className="panel-vertical">{item.title.replace('\n', ' ')}</span>
          <div className="panel-content">
            <span className="panel-tag">{item.tag}</span>
            <h3>{item.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3>
            <p>{item.desc}</p>
            <span className="panel-arrow"><ArrowUpRight size={19} /></span>
          </div>
        </button>
      ))}
    </div>
  );
}

function CurvedInput({ onSubmit }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError('Escreve o teu nome.');
    if (message.trim().length < 2) return setError('Escreve a tua mensagem.');
    setError('');
    onSubmit({ name: name.trim(), message: message.trim() });
  };
  return (
    <form className="contact-form" onSubmit={submit}>
      <label className="field-label" htmlFor="contact-name">NOME</label>
      <input id="contact-name" className="line-input" value={name} onChange={e => setName(e.target.value)} placeholder="O teu nome" autoComplete="name" required />
      <label className="field-label" htmlFor="contact-message">MENSAGEM</label>
      <textarea id="contact-message" className="line-input contact-message" value={message} onChange={e => setMessage(e.target.value)} placeholder="Escreve a tua mensagem..." rows={4} required />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="contact-send" type="submit">ENVIAR PELO WHATSAPP <ArrowUpRight size={18} /></button>
      <div className="form-foot"><span>SEM COMPROMISSO. SÓ UMA CONVERSA.</span><span>WHATSAPP DIRECT</span></div>
    </form>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cover = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        gsap.set('.reveal, .manifesto-line', { autoAlpha: 1, y: 0, x: 0, clipPath: 'inset(0 0 0 0)' });
        nav.current?.classList.add('nav-visible');
        return;
      }
      ScrollTrigger.create({
        trigger: cover.current, start: 'top top', end: 'bottom top',
        onUpdate: self => {
          if (nav.current) nav.current.classList.toggle('nav-visible', self.progress > .12);
        }
      });
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 42, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('.manifesto-line').forEach((el, i) => {
        gsap.fromTo(el, { x: i % 2 ? 50 : -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      });
      gsap.utils.toArray('.image-drift').forEach(el => {
        gsap.to(el, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });
    return () => { ctx.revert(); ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  const whatsappUrl = ({ name = '', message = '', plan = '' }) => {
    const text = plan
      ? `Olá, SocialKing! Tenho interesse no plano ${plan}. Gostaria de receber mais informações.`
      : `Olá, SocialKing!\n\nNome: ${name}\n\nMensagem: ${message}`;
    return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  };
  const openWhatsApp = (data) => {
    window.open(whatsappUrl(data), '_blank', 'noopener,noreferrer');
  };
  const goTo = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <>
      <header className="site-nav" ref={nav}>
        <a href="#top" className="nav-logo" onClick={e => { e.preventDefault(); goTo('top'); }}>SocialKing</a>
        <div className="nav-links">
          <button onClick={() => goTo('manifesto')}>Manifesto</button>
          <button onClick={() => goTo('servicos')}>O que fazemos</button>
          <button onClick={() => goTo('planos')}>Planos</button>
          <button onClick={() => goTo('equipa')}>A equipa</button>
          <button onClick={() => goTo('contacto')}>Contacto <ArrowUpRight size={13} /></button>
        </div>
        <button className="nav-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <div className="mobile-menu"><button onClick={() => goTo('manifesto')}>Manifesto <ArrowUpRight /></button><button onClick={() => goTo('servicos')}>O que fazemos <ArrowUpRight /></button><button onClick={() => goTo('planos')}>Planos <ArrowUpRight /></button><button onClick={() => goTo('equipa')}>A equipa <ArrowUpRight /></button><button onClick={() => goTo('contacto')}>Contacto <ArrowUpRight /></button><span>SOCIALKING — THE YELLOW ISSUE</span></div>}

      <main>
        <section className="cover" id="top" ref={cover}>
          <SwarmCursor
            className="cover-swarm"
            count={680}
            size={2.35}
            color="#171717"
            accentColor="#ffffff"
            spread={104}
            speed={1.05}
            swirl={0.68}
            tail={0.58}
            trail={0.72}
            wander={0.42}
            depth={0.55}
            idle="roam"
            clickEffect="burst"
            intro
          >
            <div className="cover-editorial">
              <div className="cover-corner cover-corner-tl">AGÊNCIA CRIATIVA DIGITAL<br/><span>LUANDA · ANGOLA</span></div>
              <div className="cover-corner cover-corner-tr">ESTRATÉGIA<br/>CRIATIVIDADE<br/>IMPACTO</div>
              <div className="cover-center">
                <div className="cover-word-wrap"><TechText className="cover-tech-text" text="SOCIALKING" fontFamily="Anton, Impact, sans-serif" fontWeight={400} fontSize={236} letterSpacing={-0.075} color="#080808" accentColor="#080808" reveal="letter" reach={200} dashLength={4} dashGap={2} specks={15} intro="none" clickKick guides={false} sweep={false} /></div>
              </div>
              
              <div className="cover-corner cover-corner-br">MARCA COM INTENÇÃO.<br/><span>SCROLL TO EXPLORE ↓</span></div>
            </div>
          </SwarmCursor>
        </section>

        <section className="manifesto section-dark" id="manifesto">
          <div className="section-shell">
            <div className="section-top"><Eyebrow light>01 / O MANIFESTO</Eyebrow><span className="mono muted">A PRESENÇA NÃO ACONTECE POR ACASO.</span></div>
            <div className="manifesto-copy">
              <p className="manifesto-line">PUBLICAR</p>
              <p className="manifesto-line">NÃO É</p>
              <p className="manifesto-line yellow-text">CRESCER<span>.</span></p>
            </div>
            <div className="manifesto-bottom">
              <div className="manifesto-index">01—03</div>
              <p className="reveal">Uma marca não precisa de aparecer em todo o lado. Precisa de ser lembrada no lugar certo. Juntamos estratégia, criatividade e execução para transformar presença digital em valor para o negócio.</p>
              <a className="text-link light-link" href="#servicos">A NOSSA ABORDAGEM <ArrowDownRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="services section-light" id="servicos">
          <div className="section-shell">
            <div className="section-top"><Eyebrow>02 / O QUE FAZEMOS</Eyebrow><span className="mono muted">SEIS DISCIPLINAS. UMA DIRECÇÃO.</span></div>
            <div className="services-heading reveal"><h2>IDEIAS COM<br/><span>INTENÇÃO.</span></h2><p>Do primeiro pensamento à última publicação, cada detalhe tem um propósito.</p></div>
            <AccordionGallery />
            <div className="services-bottom"><span className="mono">DESLIZA / EXPLORA / DESCOBRE</span><span className="mono">06 DISCIPLINAS <ArrowDownRight size={14} /></span></div>
          </div>
        </section>

        <section className="vision section-yellow">
          <div className="vision-top"><Eyebrow>03 / A NOSSA VISÃO</Eyebrow><span className="mono">THINK BIGGER. MOVE SMARTER.</span></div>
          <div className="vision-main">
            <p className="vision-small reveal">NÃO CRIAMOS APENAS CONTEÚDO.</p>
            <h2 className="vision-title"><span className="manifesto-line">CONSTRUÍMOS</span><span className="manifesto-line">PRESENÇA<span className="vision-dot">.</span></span></h2>
            <div className="vision-note"><span>STRATEGY × CREATIVITY</span><p>O digital é o espaço.<br/>A tua marca é a mensagem.</p></div>
          </div>
          <div className="vision-marquee" aria-hidden="true"><div>MAIS PRESENÇA — MAIS RELEVÂNCIA — MAIS PRESENÇA — MAIS RELEVÂNCIA — </div></div>
        </section>

        <section className="work section-light" id="trabalhos">
          <div className="section-shell">
            <div className="section-top"><Eyebrow>04 / DIRECÇÃO CRIATIVA</Eyebrow><span className="mono muted">ESTUDOS VISUAIS · CONCEITOS</span></div>
            <div className="work-heading reveal"><h2>O QUE UMA<br/>MARCA PODE <span>SER.</span></h2><p>Uma amostra de linguagem visual e direcção criativa. Estudos conceptuais, não campanhas atribuídas a clientes.</p></div>
            <div className="work-grid">
              <article className="work-item work-large">
                <div className="work-image"><img className="image-drift" src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1600&q=88" alt="Instalação artística com iluminação e cor" loading="lazy"/><span className="work-stamp">ESTUDO 001 / CULTURA</span></div>
                <div className="work-caption"><div><span className="mono">CONCEITO VISUAL</span><h3>Make a scene.</h3></div><span className="work-number">01</span></div>
              </article>
              <article className="work-item work-small">
                <div className="work-image"><img className="image-drift" src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=88" alt="Composição gráfica editorial" loading="lazy"/><span className="work-stamp">ESTUDO 002 / DESIGN</span></div>
                <div className="work-caption"><div><span className="mono">SISTEMA GRÁFICO</span><h3>Own the frame.</h3></div><span className="work-number">02</span></div>
              </article>
              <article className="work-item work-small">
                <div className="work-image"><img className="image-drift" src="https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=88" alt="Câmara de vídeo para produção audiovisual" loading="lazy"/><span className="work-stamp">ESTUDO 003 / MOTION</span></div>
                <div className="work-caption"><div><span className="mono">DIRECÇÃO DE IMAGEM</span><h3>Move with meaning.</h3></div><span className="work-number">03</span></div>
              </article>
            </div>
          </div>
        </section>

        <section className="principles section-dark">
          <div className="section-shell">
            <div className="section-top"><Eyebrow light>05 / O QUE NOS MOVE</Eyebrow><span className="mono muted">A DIFERENÇA ESTÁ NA INTENÇÃO.</span></div>
            <h2 className="principles-title reveal">NÃO É SÓ<br/><span>ESTAR ONLINE.</span></h2>
            <div className="principles-list">
              {[
                ['01','Pensamento antes da publicação','Cada acção começa com uma razão.'],
                ['02','Consistência com personalidade','A tua marca deve ser reconhecida sem precisar de se explicar.'],
                ['03','Criatividade com direcção','Ideias fortes precisam de objectivos claros.'],
                ['04','Relação que gera valor','Construímos conversas, não apenas impressões.']
              ].map(([n,t,d]) => <div className="principle-row" key={n}><span className="mono">{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight className="principle-arrow" size={20}/></div>)}
            </div>
          </div>
        </section>

        <section className="pricing section-light" id="planos">
          <div className="section-shell">
            <div className="section-top"><Eyebrow>06 / PLANOS</Eyebrow><span className="mono muted">ESCOLHE O TEU RITMO.</span></div>
            <div className="pricing-heading reveal"><h2>INVESTE NA<br/><span>TUA PRESENÇA.</span></h2><p>Planos mensais para diferentes momentos de crescimento. O próximo passo começa com uma conversa.</p></div>
            <div className="plans-grid">
              {plans.map((plan, i) => <article className={`plan-card ${plan.featured ? 'plan-featured' : ''}`} key={plan.name}>
                <div className="plan-top"><span className="mono">0{i+1} / 03</span>{plan.featured && <span className="plan-badge">MAIS ESCOLHIDO</span>}</div>
                <h3>{plan.name}</h3><p className="plan-unit">{plan.unit}</p>
                <div className="plan-price"><strong>{plan.price}</strong><span>KZ <small>/ MÊS</small></span></div>
                <div className="plan-rule" />
                <ul>{plan.items.map(item => <li key={item}><Check size={15}/>{item}</li>)}</ul>
                <a className="plan-cta" href={whatsappUrl({plan:plan.name})} target="_blank" rel="noopener noreferrer" onClick={(event) => { event.preventDefault(); window.open(whatsappUrl({plan:plan.name}), "_blank", "noopener,noreferrer"); }}>QUERO O PLANO {plan.name} <ArrowUpRight size={17}/></a>
              </article>)}
            </div>
            <p className="pricing-note">* O investimento em publicidade e eventuais custos de influenciadores são definidos conforme as necessidades de cada campanha.</p>
          </div>
        </section>

        <section className="about section-yellow">
          <div className="section-shell about-shell">
            <div className="section-top"><Eyebrow>07 / SOCIALKING</Eyebrow><span className="mono">CRIAMOS. CONECTAMOS. CONQUISTAMOS.</span></div>
            <div className="about-grid">
              <h2 className="reveal">UMA MARCA<br/>COM <span>VISÃO.</span></h2>
              <div className="about-copy reveal"><p>Somos a SocialKing. Acreditamos que marcas fortes não se constroem por acaso — constroem-se com intenção, clareza e criatividade.</p><p>Trabalhamos para aproximar negócios das pessoas, transformando ideias em experiências e presença em relação.</p><a className="text-link" href="#contacto">VAMOS CONVERSAR <ArrowUpRight size={17}/></a></div>
            </div>
            <div className="about-giant" aria-hidden="true">SK</div>
          </div>
        </section>


        <section className="team-section section-dark" id="equipa">
          <div className="section-shell">
            <div className="section-top"><Eyebrow light>08 / QUEM ESTÁ POR TRÁS</Eyebrow><span className="mono muted">PESSOAS. VISÃO. EXECUÇÃO.</span></div>
            <div className="team-heading reveal">
              <h2>AS PESSOAS<br/>POR TRÁS DA <span>SOCIALKING.</span></h2>
              <p>Uma equipa com visão, responsabilidade e vontade de transformar boas ideias em marcas relevantes.</p>
            </div>
            <article className="team-profile team-pca">
              <div className="team-copy reveal">
                <span className="team-role">01 / PCA</span>
                <h3>Presidente do Conselho<br/>de Administração</h3>
                <p>Define a visão, acompanha a direcção estratégica e assegura que cada decisão mantém a SocialKing fiel à sua ambição.</p>
                <a className="team-portfolio" href="#trabalhos">VER PORTFÓLIO <ArrowUpRight size={17}/></a>
              </div>
              <div className="team-photo reveal">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1100&q=88" alt="Fotografia provisória do Presidente do Conselho de Administração" loading="lazy"/>
                <span className="team-photo-caption">PCA — SOCIALKING</span>
              </div>
            </article>
            <article className="team-profile team-ceo">
              <div className="team-copy reveal">
                <span className="team-role">02 / CEO</span>
                <h3>Chief Executive<br/>Officer</h3>
                <p>Lidera a operação, transforma estratégia em acção e coordena o trabalho que aproxima marcas das pessoas certas.</p>
                <a className="team-portfolio" href="#trabalhos">VER PORTFÓLIO <ArrowUpRight size={17}/></a>
              </div>
              <div className="team-lanyard reveal">
                <div className="team-lanyard-label">IDENTIFICAÇÃO / EQUIPA EXECUTIVA</div>
                <Lanyard
                  frontImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=88"
                  backImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=88"
                  imageFit="cover"
                  orientation="portrait"
                  finish="glossy"
                  cardColor="#ffffff"
                  strapColor="#ffd400"
                  metal="graphite"
                  size={0.68}
                  strapLength={0.58}
                  gravity={0.85}
                  damping={0.58}
                  breeze={0.18}
                  interactive
                  intro
                  className="team-lanyard-canvas"
                />
                <span className="team-photo-caption">CEO — SOCIALKING / CARTÃO INTERACTIVO</span>
              </div>
            </article>
            <div className="team-footnote"><span>DUAS FUNÇÕES. UMA DIRECÇÃO.</span><span>CRIAMOS. CONECTAMOS. CONQUISTAMOS.</span></div>
          </div>
        </section>

        <section className="contact section-dark" id="contacto">
          <div className="section-shell">
            <div className="section-top"><Eyebrow light>09 / O PRÓXIMO CAPÍTULO</Eyebrow><span className="mono muted">LET'S MAKE IT COUNT.</span></div>
            <div className="contact-heading"><h2>A TUA MARCA<br/>PODE IR <span>MAIS LONGE.</span></h2><p>Conta-nos onde queres chegar. Nós ajudamos a pensar no caminho.</p></div>
            <div className="contact-grid">
              <div className="contact-left"><CurvedInput onSubmit={openWhatsApp}/><div className="direct-contact"><span className="mono">OU CONTACTA-NOS DIRECTAMENTE</span><a href="https://wa.me/244940378800" target="_blank" rel="noreferrer">+244 940 378 800 <ArrowUpRight size={15}/></a><a href="mailto:gruposocialking@gmail.com">GRUPOSOCIALKING@GMAIL.COM <ArrowUpRight size={15}/></a></div></div>
              <div className="contact-side"><span className="side-index">SK / 2026</span><p>O teu próximo grande passo pode começar com uma mensagem.</p><a className="round-link" href="https://wa.me/244940378800?text=Ol%C3%A1%20SocialKing%2C%20quero%20conversar." target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp"><ArrowUpRight size={30}/></a></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-top"><a href="#top" className="footer-brand">SocialKing</a><span className="mono">THE YELLOW ISSUE / Nº 001</span></div>
        <div className="footer-bottom"><span>© SOCIALKING 2026. TODOS OS DIREITOS RESERVADOS.</span><div><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12}/></a><a href="mailto:gruposocialking@gmail.com">EMAIL <ArrowUpRight size={12}/></a><a href="https://wa.me/244940378800" target="_blank" rel="noreferrer">WHATSAPP <ArrowUpRight size={12}/></a></div><a href="#top" className="back-top">BACK TO TOP ↑</a></div>
      </footer>
    </>
  );
}