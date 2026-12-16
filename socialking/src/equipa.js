import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Conteúdo centralizado: substituir os campos "A DEFINIR" pelos dados confirmados.
// imagePath vazio mantém um espaço editorial; não são gerados retratos fictícios.
const teamMembers = [
  {id:'01',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 50%',imageWidth:'45vw',imageHeight:'68vh',alignment:'left',background:'cream',animation:'clip-up',layout:'portrait',placeholder:'#31594D'},
  {id:'02',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 42%',imageWidth:'55vw',imageHeight:'82vh',alignment:'right',background:'forest',animation:'slide-right',layout:'wide',placeholder:'#49685B'},
  {id:'03',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 50%',imageWidth:'65vw',imageHeight:'90vh',alignment:'left',background:'cream',animation:'zoom-soft',layout:'full',placeholder:'#7A897B'},
  {id:'04',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 35%',imageWidth:'75vw',imageHeight:'90vh',alignment:'right',background:'ink',animation:'clip-left',layout:'overlay',placeholder:'#344E45'},
  {id:'05',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 50%',imageWidth:'55vw',imageHeight:'74vh',alignment:'left',background:'cream',animation:'rise',layout:'portrait',placeholder:'#8B9687'},
  {id:'06',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 50%',imageWidth:'65vw',imageHeight:'82vh',alignment:'right',background:'forest',animation:'clip-right',layout:'wide',placeholder:'#31594D'},
  {id:'07',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 40%',imageWidth:'45vw',imageHeight:'88vh',alignment:'left',background:'cream',animation:'zoom-soft',layout:'portrait',placeholder:'#6E7F70'},
  {id:'08',name:'NOME A DEFINIR',role:'FUNÇÃO A DEFINIR',description:'Descrição profissional a adicionar quando os dados desta pessoa forem confirmados.',specialties:'ESPECIALIDADES A DEFINIR',imagePath:'',imagePosition:'50% 50%',imageWidth:'90vw',imageHeight:'90vh',alignment:'right',background:'ink',animation:'clip-up',layout:'full',placeholder:'#294A40'}
];

const root = document.querySelector('#members-root');
const count = document.querySelector('#progress-count');
const fill = document.querySelector('#progress-fill');
const escapeHTML = (value='') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function renderMember(member) {
  const reversed = member.alignment === 'right' ? 'is-reversed' : '';
  const layout = member.layout === 'overlay' ? 'layout-overlay' : member.layout === 'wide' ? 'layout-wide' : member.layout === 'full' ? 'layout-full' : '';
  const theme = member.background === 'forest' ? 'theme-forest' : member.background === 'ink' ? 'theme-ink' : '';
  const visual = member.imagePath
    ? `<img class="member-photo" src="${escapeHTML(member.imagePath)}" alt="Retrato de ${escapeHTML(member.name)}" loading="lazy" style="--image-position:${escapeHTML(member.imagePosition)}">`
    : `<div class="member-photo-placeholder" role="img" aria-label="Fotografia de ${escapeHTML(member.name)} por adicionar" style="--placeholder-bg:${member.placeholder}"><small><span>SOCIALKING / PORTRAIT ${member.id}</span><span>IMAGEM A ADICIONAR</span></small><span class="placeholder-number">${member.id}</span><small><span>BEHIND THE LIGHT</span><span>ANGOLA</span></small></div>`;
  return `
    <article class="member-row ${reversed} ${layout} ${theme}" id="member-${member.id}" data-member="${member.id}" data-animation="${member.animation}" style="--image-width:${member.imageWidth};--image-height:${member.imageHeight}">
      <div class="member-visual">${visual}</div>
      <div class="member-copy">
        <div class="member-meta"><span>INTEGRANTE ${member.id} / 08</span><span class="meta-line"></span><span>SOCIALKING</span></div>
        <h2 class="member-name">${escapeHTML(member.name)}</h2>
        <p class="member-role">${escapeHTML(member.role)}</p>
        <p class="member-description">${escapeHTML(member.description)}</p>
        <div class="member-specialties"><span class="member-specialties-label">ESPECIALIDADES</span><div class="member-specialties-value">${escapeHTML(member.specialties)}</div></div>
      </div>
    </article>`;
}
root.innerHTML = teamMembers.map((member,index) => `${renderMember(member)}${index === 3 ? '<section class="bl-interlude" id="what-unites"><div class="interlude-top"><span>ENTRE PESSOAS, IDEIAS E EXECUÇÃO</span><span>SOCIALKING / 04—05</span></div><p class="interlude-kicker">O QUE NOS UNE</p><h2>OITO PESSOAS.<br><em>UMA DIRECÇÃO.</em></h2><p class="interlude-copy">Cada pessoa traz uma perspectiva, uma capacidade e uma forma diferente de resolver problemas. É essa combinação que dá forma ao trabalho da SocialKing.</p><div class="interlude-words"><span>PENSAR.</span><span>CRIAR.</span><span>EXECUTAR.</span><span>EVOLUIR.</span></div></section>' : ''}`).join('');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  const hero = gsap.timeline({defaults:{ease:'power3.out'}});
  hero.to('.bl-hero h1>span',{clipPath:'inset(0 0 0% 0)',y:0,duration:1.15,stagger:.18},.25)
    .from('.bl-hero-top > *, .bl-eyebrow, .bl-hero-bottom > *',{y:18,opacity:0,duration:.65,stagger:.08},.2)
    .from('.bl-hero-orbit',{scale:.88,opacity:0,duration:1.4},.1);

  document.querySelectorAll('.member-row').forEach((section,index) => {
    const visual = section.querySelector('.member-visual');
    const copy = section.querySelector('.member-copy');
    const image = section.querySelector('.member-photo');
    const type = section.dataset.animation;
    const from = type.includes('left') ? 'inset(0 100% 0 0)' : type.includes('right') ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)';
    gsap.fromTo(visual,{clipPath:from,scale:type==='zoom-soft'?.94:1.02},{clipPath:'inset(0 0 0 0)',scale:1,duration:1.15,ease:'power3.inOut',scrollTrigger:{trigger:section,start:'top 72%',once:true}});
    gsap.from(copy,{y:38,opacity:0,duration:.85,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 66%',once:true}});
    if(image) gsap.fromTo(image,{scale:1.12},{scale:1,duration:1.5,ease:'power2.out',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:.5}});
    ScrollTrigger.create({trigger:section,start:'top 55%',end:'bottom 55%',onEnter:()=>updateProgress(index),onEnterBack:()=>updateProgress(index)});
  });
  gsap.from('.interlude-kicker, .bl-interlude h2, .interlude-copy, .interlude-words span',{y:34,opacity:0,duration:.8,stagger:.1,ease:'power2.out',scrollTrigger:{trigger:'.bl-interlude',start:'top 72%',once:true}});
  gsap.from('.bl-outro h2, .outro-copy, .outro-actions',{y:35,opacity:0,duration:.8,stagger:.12,scrollTrigger:{trigger:'.bl-outro',start:'top 65%',once:true}});
} else {
  document.querySelectorAll('.bl-hero h1>span').forEach(el=>{el.style.clipPath='none';el.style.transform='none';});
}
function updateProgress(index) {
  const number = String(index+1).padStart(2,'0');
  count.innerHTML = `${number} <i>/ 08</i>`;
  gsap.to(fill,{scaleX:(index+1)/8,duration:.35,ease:'power1.out'});
}
updateProgress(0);
document.querySelectorAll('.bl-nav nav a[href^="#"]').forEach(link => link.addEventListener('click',()=>document.querySelector('.bl-nav nav .is-current')?.classList.remove('is-current')));
window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
