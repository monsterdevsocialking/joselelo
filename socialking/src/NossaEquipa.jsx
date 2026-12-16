import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import Lanyard from './components/Lanyard.jsx';
import './NossaEquipa.css';

const members = [
  {
    number: '01',
    role: 'PCA',
    title: 'Presidente do Conselho de Administração',
    description: 'Define a visão, acompanha a direcção estratégica e assegura que cada decisão mantém a SocialKing fiel à sua ambição.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=90',
    strap: '#ffd400',
    label: 'PCA — SOCIALKING'
  },
  {
    number: '02',
    role: 'CEO',
    title: 'Chief Executive Officer',
    description: 'Lidera a operação, transforma estratégia em acção e coordena o trabalho que aproxima marcas das pessoas certas.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=90',
    strap: '#ffffff',
    label: 'CEO — SOCIALKING'
  }
];

function Member({ member }) {
  return (
    <article className="team-page-member">
      <div className="team-page-copy">
        <span className="team-page-role">{member.number} / {member.role}</span>
        <h2>{member.title}</h2>
        <p>{member.description}</p>
        <a className="team-page-portfolio" href="/#trabalhos">VER PORTFÓLIO <ArrowUpRight size={17}/></a>
      </div>
      <div className="team-page-stage" aria-label={`Cartão interactivo de ${member.role}`}>
        <div className="team-page-stage-note">IDENTIFICAÇÃO / SOCIALKING</div>
        <Lanyard
          frontImage={member.image}
          backImage={member.image}
          imageFit="cover"
          orientation="portrait"
          finish="glossy"
          cardColor="#ffffff"
          strapColor={member.strap}
          metal="graphite"
          size={0.62}
          strapLength={0.68}
          gravity={0.9}
          damping={0.48}
          elasticity={0.62}
          breeze={0.12}
          interactive
          intro
          className="team-page-lanyard"
        />
        <span className="team-page-stage-caption">{member.label} / ARRASTA O CARTÃO</span>
      </div>
    </article>
  );
}

export default function NossaEquipa() {
  return (
    <main className="team-page">
      <header className="team-page-nav">
        <a href="/" className="team-page-brand">SocialKing</a>
        <a href="/" className="team-page-back"><ArrowDownLeft size={16}/> VOLTAR AO SITE</a>
      </header>
      <section className="team-page-intro">
        <div className="team-page-kicker"><span/> SOCIALKING / QUEM SOMOS</div>
        <h1>NOSSA<br/><em>EQUIPA.</em></h1>
        <p>As pessoas que orientam a visão e transformam estratégia em movimento.</p>
      </section>
      <section className="team-page-list">
        {members.map(member => <Member key={member.role} member={member}/>)}
      </section>
      <footer className="team-page-footer">
        <span>SOCIALKING — THE YELLOW ISSUE</span>
        <a href="https://wa.me/244940378800" target="_blank" rel="noreferrer">FALAR CONNOSCO <ArrowUpRight size={15}/></a>
      </footer>
    </main>
  );
}
