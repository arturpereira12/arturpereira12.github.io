import { useEffect, useRef, useState } from "react";
import { projects, experiences } from "../data";
import { awards } from "./Awards";
import "./Album.css";
import AlbumLinks from "./AlbumLinks";
import Letter from "./Letter";
import MiniArtur from "./MiniArtur";
import Covers from "./Covers";

const base = import.meta.env.BASE_URL;
const chapters = [
  ["trajetoria", "Experiências"],
  ["projetos", "Projetos"],
  ["conquistas", "Conquistas"],
  ["contato", "Contato"],
];

export default function Album() {
  const [reaction,reactTo] = useState(null);
  const book = useRef(null);
  useEffect(() => {
    const pages = Array.from(book.current.querySelectorAll(".al-sheet"));
    const sections = book.current.querySelectorAll(":scope > section, :scope > footer");
    const history = book.current.querySelector(".al-history");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    function paint() {
      frame = null;
      const rects = pages.map(page => page.getBoundingClientRect());
      sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const reveal = Math.min(1,Math.max(0,Math.min(top/(innerHeight*.42)-1.38,(document.documentElement.scrollHeight-scrollY-innerHeight)/180)));
        section.style.setProperty("--lift",motion.matches ? 0 : reveal);
      });
      const activePage = rects.slice(0,experiences.length+1).filter(rect => rect.top < innerHeight*.56).length;
      history.style.setProperty("--leaf", Math.max(1,activePage));
      pages.forEach((page,i) => {
        const progress = Math.min(1,Math.max(0,(innerHeight-rects[i].top)/(innerHeight*.63)));
        page.style.setProperty("--turn",motion.matches ? 0 : 1-progress);
      });
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue);
    motion.addEventListener("change",queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",queue);
      window.removeEventListener("resize",queue);
      motion.removeEventListener("change",queue);
    };
  },[]);
  return (
    <main id="main" className="al-book" ref={book}>
      <MiniArtur reaction={reaction}/>
      <Covers reactTo={reactTo}>
          <div className="al-intro">
            <h1>Artur <br/>Pereira</h1>
            <p>Sou de João Pessoa. Estudo Ciência da Computação na UFPB e pesquiso visão computacional no <a href="https://aria.ci.ufpb.br/">ARIA</a>.</p>
            <nav aria-label="Índice do álbum">
              {chapters.map(([id,title]) => <a key={id} href={'#'+id}>{title}</a>)}
            </nav>
          </div>
      </Covers>
      <section id="trajetoria" className="al-history">
        <div className="al-margin">
          <h2>Por onde <br/>passei</h2>
          <p>Da pesquisa no ARIA de volta ao meu primeiro aplicativo.</p>
          <div className="al-tabs" aria-label="Atalhos da trajetória" style={{"--count":experiences.length+1}}>
            {experiences.map((exp,i) => <a key={exp.company} href={"#folha-"+i} aria-label={exp.company}>{i+1}</a>)}
            <a href={"#folha-"+experiences.length} aria-label="Formação">{experiences.length+1}</a>
          </div>
        </div>
        <div className="al-pages">
          {experiences.map((exp,i) => (
            <article className="al-sheet" id={"folha-"+i} key={exp.company}>
              {exp.company.startsWith("TRILHA") && <img className="al-group" src={base+"trilhasonoragrupo.jpg"} alt="Grupo Trilha Sonora"/>}
              <small>{exp.period}</small>
              <h3>{exp.company}</h3>
              <strong>{exp.role}</strong>
              <p>{exp.description}</p>
              <small>{exp.tags.join(" / ")}</small>
            </article>
          ))}
          <article className="al-sheet" id={"folha-"+experiences.length}>
            <small>Formação</small>
            <h3>Ciência da Computação</h3>
            <p>Universidade Federal da Paraíba<br/>Junho de 2024 a dezembro de 2027 (previsão) · GPA 8,98/10</p>
            <h3>Data Science em Nápoles</h3>
            <p>Estudante visitante na Università degli Studi di Napoli Federico II, de fevereiro a julho de 2027 (previsto).</p>
          </article>
        </div>
      </section>
      <section id="projetos" className="al-projects">
        <h2>Meus projetos</h2>
        {projects.map((p,i) => (
          <article id={"obra-"+i} key={p.title} className="al-sheet">
            <figure>
              {p.image && <img loading="lazy" src={base+p.image} alt={p.title}/>}
              <figcaption>{p.note}</figcaption>
            </figure>
            <div>
              <small>{p.category}</small>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <small>{p.tags.join(" / ")}</small>
              {p.github && <a href={p.github}>Ver no GitHub ↗</a>}
            </div>
          </article>
        ))}
      </section>
      <section id="conquistas" className="al-prizes">
        <h2>Recortes</h2>
        {awards.map(a => (
          <details key={a.title}>
            <summary>{a.title} <small>{a.date}</small></summary>
            <p>{a.source} — {a.description}</p>
          </details>
        ))}
      </section>
      <footer id="contato">
        <Letter/>
        <AlbumLinks/>
      </footer>
    </main>
  );
}





