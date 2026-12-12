import Disco from './Disco';
import Album from './Album';
import { useState, useEffect, useRef } from 'react';
import Cover from './Cover';
import StyleLab, { covers, PianoStudy } from '../components/StyleLab';
import Piano from '../components/Piano';
import { experiences, projects } from '../data';
import { awards } from './Awards';
import './DesignStudies.css';

const base = import.meta.env.BASE_URL;
const menu = [['sobre','Sobre'],['projetos','Projetos'],['trajetoria','Trajetória'],['conquistas','Conquistas'],['contato','Contato']];
const intro = 'Como pesquisador no ARIA, desenvolvo soluções em visão computacional, dados e inteligência artificial para problemas reais.';
const bio = 'Minha trajetória conecta pesquisa aplicada, análise de dados para políticas públicas e desenvolvimento de software. Este espaço reúne as experiências e os projetos que fazem parte desse caminho.';
function Nav(){ return <nav aria-label="Navegação principal">{menu.map(([id,label])=><a href={`#${id}`} key={id}>{label}</a>)}</nav> }
function Tags({items}){return <ul className="ds-tags">{items.map(t=><li key={t}>{t}</li>)}</ul>}
function Education(){return <div className="ds-education"><article><img src={`${base}ufpb-logo.png`} alt=""/><div><h3>Ciência da Computação</h3><p>Universidade Federal da Paraíba</p><small>jun 2024 — dez 2027 (previsão) · GPA 8,98/10</small></div></article><article><img src={`${base}unina-logo.png`} alt=""/><div><h3>Estudante visitante · Data Science</h3><p>Università degli Studi di Napoli Federico II (UNINA)</p><small>fev 2027 — jul 2027 · Nápoles, Itália</small></div></article></div>}
function ProjectContent({p}){return <><p className="ds-category">{p.category}</p><h3>{p.title}</h3><p>{p.description}</p><Tags items={p.tags}/><p className="ds-note">{p.note}</p>{p.github && <a className="ds-link" href={p.github} target="_blank" rel="noreferrer">Explorar projeto ↗</a>}</>}
function ProjectImage({p}){return <div className={`ds-project-image ${p.className}`}><img src={`${base}${p.image}`} alt={`Prévia do projeto ${p.title}`} loading="lazy"/></div>}
function AwardList(){return <div className="ds-awards">{awards.map(a=><article key={a.title}><span>{a.date}</span><h3>{a.title}</h3><small>{a.source}</small><p>{a.description}</p></article>)}</div>}
function Contact(){const [copied,setCopied]=useState(false); return <><p>Para conversar sobre projetos, pesquisa ou oportunidades, entre em contato por e-mail ou pelo LinkedIn.</p><div className="ds-mail"><a href="mailto:arturguedespereira@gmail.com">arturguedespereira@gmail.com</a><button onClick={async()=>{try{await navigator.clipboard.writeText('arturguedespereira@gmail.com');setCopied(true)}catch{setCopied(false)}}}>{copied?'Copiado ✓':'Copiar'}</button><span className="sr-only" role="status">{copied?'E-mail copiado':''}</span></div><div className="ds-contact-links"><a href="https://linkedin.com/in/arturpereira12" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/arturpereira12" target="_blank" rel="noreferrer">GitHub ↗</a><a href={`${base}Artur-Pereira-CV-PTBR.pdf`} download>Currículo PT ↓</a><a href={`${base}Artur-Pereira-CV-EN.pdf`} download>Currículo EN ↓</a></div><small>João Pessoa, Paraíba · Brasil</small></>}
function IntroLine(){return <p>Ciência da Computação — UFPB.<br/>Pesquisador no <a href="https://aria.ci.ufpb.br/" target="_blank" rel="noreferrer">ARIA ↗</a></p>}
function Footer(){return <footer className="ds-footer"><a href="#inicio">Artur Pereira.</a><span>Pesquisa, dados e inteligência artificial.</span><small>© {new Date().getFullYear()} Artur Pereira</small></footer>}

function Halftone(){return <div className="ds-site ds-halftone">
  <header className="ht-masthead"><a href="#inicio">ap.</a><span>Pesquisa, dados & IA</span><span>João Pessoa, Brasil</span></header><Nav/>
  <main id="main"><section id="inicio" className="ht-cover"><div className="ht-cover-title"><h1>Artur<br/>Pereira<span>.</span></h1><div><IntroLine/><a className="ds-link" href="#projetos">Conheça os projetos ↓</a></div></div><div className="ht-cover-bottom"><div className="ht-piano"><PianoStudy/><Piano/></div><div className="ht-cover-aside"><span>Curiosidade.<br/>Prática.<br/>Repertório.</span><p>{intro}</p></div></div></section>
  <section id="projetos" className="ht-projects"><div className="ht-section-title"><h2>Ideias em prática.</h2><span>Meus projetos</span></div>{projects.map((p,i)=><article className="ht-feature" key={p.title}><ProjectImage p={p}/><div><span className="ht-project-number">{String(i+1).padStart(2,'0')}</span><ProjectContent p={p}/></div></article>)}</section>
  <section id="sobre" className="ht-about"><div><h2>Entre a pesquisa<br/>e o mundo real.</h2><p>{intro}</p><p>{bio}</p></div><Education/></section>
  <section id="trajetoria" className="ht-career"><div className="ht-section-title"><h2>Minha trajetória.</h2><span>Experiência</span></div><div className="ht-career-columns">{experiences.map(e=><article key={e.company}><small>{e.period}{e.current?' · Em andamento':''}</small><h3>{e.company}</h3><p className="ds-role">{e.role}</p><p>{e.description}</p><Tags items={e.tags}/></article>)}</div></section>
  <section id="conquistas" className="ht-honors"><h2>Conquistas pelo caminho.</h2><p>Reconhecimentos em escrita, ciência e olimpíadas acadêmicas.</p><AwardList/></section>
  <section id="contato" className="ht-contact"><h2>Vamos trocar<br/>ideias.</h2><div><Contact/></div></section></main><Footer/>
</div>}

function Blueprint(){const [selected,setSelected]=useState(0); const [opened,setOpened]=useState(0);return <div className="ds-site ds-blueprint">
  <aside className="bp-sidebar"><a className="bp-brand" href="#inicio">ap<span>+</span></a><p>Artur Pereira<br/>Pesquisa, dados & IA</p><Nav/><small>João Pessoa<br/>Brasil</small><a href={`${base}Artur-Pereira-CV-PTBR.pdf`} download>Baixar currículo ↓</a></aside>
  <main id="main" className="bp-canvas"><section id="inicio" className="bp-hero"><div className="bp-titleblock"><span>Portfólio / Artur Pereira</span><span>Ciência da Computação</span></div><div className="bp-hero-grid"><div><h1>Artur<br/>Pereira<span>+</span></h1><IntroLine/><p>{intro}</p></div><div className="bp-instrument"><PianoStudy/><Piano/></div></div><div className="bp-spec"><span>Pesquisa aplicada</span><span>Visão computacional</span><span>Inteligência artificial</span></div></section>
  <section id="projetos" className="bp-projects"><header className="bp-section-head"><h2>Projetos em detalhe</h2><span>Selecione uma ficha</span></header><div className="bp-project-workspace"><div className="bp-project-index" role="group" aria-label="Selecionar projeto">{projects.map((p,i)=><button key={p.title} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>{p.title}</span><small>{p.category}</small><span aria-hidden="true">↗</span></button>)}</div><article className="bp-project-sheet" key={selected}><ProjectImage p={projects[selected]}/><div><ProjectContent p={projects[selected]}/></div></article></div></section>
  <section id="trajetoria" className="bp-history"><header className="bp-section-head"><h2>Registro de experiência</h2><span>2024 — atual</span></header>{experiences.map((e,i)=><article className={`bp-record ${opened===i?'open':''}`} key={e.company}><button aria-expanded={opened===i} aria-controls={`record-${i}`} onClick={()=>setOpened(opened===i?-1:i)}><span>{e.period}</span><strong>{e.company}</strong><span>{opened===i?'−':'+'}</span></button><div id={`record-${i}`} hidden={opened!==i}><p className="ds-role">{e.role}{e.current?' · Em andamento':''}</p><p>{e.description}</p><Tags items={e.tags}/></div></article>)}</section>
  <div className="bp-dual"><section id="sobre"><header className="bp-section-head"><h2>Formação & pesquisa</h2></header><p>{intro}</p><p>{bio}</p><Education/></section><section id="conquistas"><header className="bp-section-head"><h2>Reconhecimentos</h2></header><p>Reconhecimentos em escrita, ciência e olimpíadas acadêmicas.</p><AwardList/></section></div>
  <section id="contato" className="bp-contact"><div><span>Contato / novos projetos</span><h2>Vamos trocar ideias<span>+</span></h2></div><Contact/></section><Footer/></main>
</div>}

function Deco(){return <div className="ds-site ds-deco"><header className="dc-header"><a href="#inicio">AP</a><Nav/><a href="#contato">Vamos conversar</a></header><main id="main">
  <section id="inicio" className="dc-opening"><div className="dc-fan" aria-hidden="true"/><p>Pesquisa, dados & IA · João Pessoa, Brasil</p><h1>Artur Pereira</h1><IntroLine/><div className="dc-piano"><PianoStudy/><Piano/></div><a className="dc-next" href="#sobre">Conheça minha trajetória<br/><span>↓</span></a></section>
  <section id="sobre" className="dc-biography"><div className="dc-monogram" aria-hidden="true">AP</div><div><span className="dc-chapter">Sobre mim</span><h2>Curiosidade.<br/>Prática. Repertório.</h2><p>{intro}</p><p>{bio}</p></div><Education/></section>
  <section id="trajetoria" className="dc-repertoire"><header><span className="dc-chapter">Minha trajetória</span><h2>Experiência em composição.</h2></header><div className="dc-experience-list">{experiences.map(e=><article key={e.company}><div><span>{e.period}</span>{e.current&&<small>Em andamento</small>}</div><div><h3>{e.company}</h3><p className="ds-role">{e.role}</p></div><div><p>{e.description}</p><Tags items={e.tags}/></div></article>)}</div></section>
  <section id="projetos" className="dc-gallery"><header><span className="dc-chapter">Meus projetos</span><h2>Obras selecionadas.</h2></header><div className="dc-projects">{projects.map(p=><article key={p.title}><div className="dc-arch"><ProjectImage p={p}/></div><div className="dc-project-copy"><ProjectContent p={p}/></div></article>)}</div></section>
  <section id="conquistas" className="dc-distinctions"><header><span className="dc-chapter">Conquistas pelo caminho</span><h2>Distinções.</h2><p>Reconhecimentos em escrita, ciência e olimpíadas acadêmicas.</p></header><AwardList/></section>
  <section id="contato" className="dc-invitation"><span className="dc-chapter">Contato</span><h2>A próxima composição<br/>começa aqui.</h2><Contact/></section></main><Footer/></div>}

export default function DesignStudies(){const [style,setStyle]=useState(()=>{const s=new URLSearchParams(location.search).get('estilo');return [...covers,'halftone','blueprint','deco'].includes(s)?s:'album'});return <><StyleLab onStyleChange={setStyle}/><a className="skip-link" href="#main">Pular para o conteúdo</a>{style==='blueprint'?<Blueprint/>:style==='deco'?<Deco/>:style==="disco"?<Disco/>:style==="album"?<Album/>:style==="mare"?<Mare/>:<Halftone/>}</>}

function Mare(){
  const log = useRef(null);
  const [current,setCurrent] = useState(0);
  useEffect(()=>{
    const chapters = [...log.current.querySelectorAll("article")];
    let frame;
    const update = () => {
      frame = null;
      const index = chapters.filter(el => el.getBoundingClientRect().top <= innerHeight * .62).length;
      setCurrent(Math.max(0,index-1));
    };
    const schedule = () => { if (!frame) frame=requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
    };
  },[]);
  return <div className="ds-site edition-mare">
    <main id="main">
      <Cover><Nav/></Cover>
      <section id="projetos" className="sea-log" ref={log}>
        <div className="sea-window">
          <ProjectImage p={projects[current]} key={current}/>
          <div className="sea-index">{projects.map((p,i)=>
            <a key={p.title} href={'#mergulho-'+i} aria-label={p.title} aria-current={i===current?'step':undefined}>{i+1}</a>)}</div>
        </div>
        <div>{projects.map((p,i)=><article key={p.title} id={'mergulho-'+i}><ProjectContent p={p}/></article>)}</div>
      </section>
      <section id="sobre" className="sea-land">
        <div><h2>João Pessoa<br/>é minha base.</h2><p>{bio}</p></div><Education/>
      </section>
      <section id="trajetoria" className="sea-path">
        <h2>Por onde passei</h2>
        {experiences.map(e=><details key={e.company} open={e.current}><summary><small>{e.period}</small>{e.company}</summary>
          <b>{e.role}</b><p>{e.description}</p><Tags items={e.tags}/></details>)}
      </section>
      <section id="conquistas" className="sea-path"><h2>Conquistas</h2><AwardList/></section>
      <section id="contato" className="sea-land"><h2>Vamos conversar?</h2><div><Contact/></div></section>
    </main><Footer/>
  </div>
}

