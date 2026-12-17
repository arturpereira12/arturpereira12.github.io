import { useEffect, useRef, useState } from "react";
import { projects, experiences } from "../data";
import { awards } from "./Awards";
import "./Album.css";
import AlbumLinks from "./AlbumLinks";
import Letter from "./Letter";
import MiniArtur from "./MiniArtur";
import Covers from "./Covers";
import { translations } from "./translations";

const base = import.meta.env.BASE_URL;
const chapters = [
  ["trajetoria", "Experiências"],
  ["projetos", "Projetos"],
  ["conquistas", "Conquistas"],
  ["contato", "Contato"],
];

export default function Album() {
  const [reaction,reactTo] = useState(null);
  const [lang, setLang] = useState(() => Math.max(0, ["pt-BR", "it", "en"].indexOf(localStorage.getItem("mini-language"))));
  const t = translations[lang];
  useEffect(() => { document.documentElement.lang = ["pt-BR", "it", "en"][lang]; localStorage.setItem("mini-language", ["pt-BR", "it", "en"][lang]); }, [lang]);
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
      <a className="skip-link" href="#sobre">{t.skip}</a>
      <MiniArtur reaction={reaction} lang={lang} setLang={setLang} t={t}/>
      <Covers reactTo={reactTo} chapters={chapters} t={t}>
          <div className="al-intro">
            <h1>Artur<br/>Pereira</h1>
            <p>{t.intro} <a href="https://aria.ci.ufpb.br/">ARIA</a>.</p>
            <nav aria-label={t.navigation}>
              {chapters.map(([id], i) => <a key={id} href={'#'+id}>{t.chapters[i]}</a>)}
            </nav>
          </div>
      </Covers>
      <section id="trajetoria" className="al-history">
        <div className="al-margin">
          <h2>{t.history}</h2>
          <p>{t.historyIntro}</p>
          <div className="al-tabs" aria-label={t.history} style={{"--count":experiences.length+1}}>
            {experiences.map((exp,i) => <a key={exp.company} href={"#folha-"+i} aria-label={t.experiences?.[i]?.[3] || exp.company}>{i+1}</a>)}
            <a href={"#folha-"+experiences.length} aria-label={t.education}>{experiences.length+1}</a>
          </div>
        </div>
        <div className="al-pages">
          {experiences.map((exp,i) => (
            <article className="al-sheet" id={"folha-"+i} key={exp.company}>
              {exp.company.startsWith("TRILHA") && <img className="al-group" src={base+"trilhasonoragrupo.jpg"} alt={t.groupPhoto}/>}
              <small>{t.experiences?.[i]?.[0] || exp.period}</small>
              <h3>{t.experiences?.[i]?.[3] || exp.company}</h3>
              <strong>{t.experiences?.[i]?.[1] || exp.role}</strong>
              <p>{t.experiences?.[i]?.[2] || exp.description}</p>
              <small>{exp.tags.map(tag => t.tags?.[tag] || tag).join(" / ")}</small>
            </article>
          ))}
          <article className="al-sheet" id={"folha-"+experiences.length}>
            <small>{t.education}</small>
            <h3>{t.degree}</h3>
            <p>Universidade Federal da Paraíba<br/>{t.degreeDate}</p>
            <h3>{t.naples}</h3>
            <p>{t.visiting}</p>
          </article>
        </div>
      </section>
      <section id="projetos" className="al-projects">
        <h2>{t.projects}</h2>
        {projects.map((p,i) => (
          <article id={"obra-"+i} key={p.title} className="al-sheet">
            <figure>
              {p.image && <img loading="lazy" src={base+p.image} alt={t.projectTitles?.[i] || p.title}/>}
              <figcaption>{t.projectData?.[i]?.[2] || p.note}</figcaption>
            </figure>
            <div>
              <small>{t.projectData?.[i]?.[0] || p.category}</small>
              <h3>{t.projectTitles?.[i] || p.title}</h3>
              <p>{t.projectData?.[i]?.[1] || p.description}</p>
              <small>{p.tags.join(" / ")}</small>
              {p.github && <a href={p.github}>{t.github} ↗</a>}
            </div>
          </article>
        ))}
      </section>
      <section id="conquistas" className="al-prizes">
        <h2>{t.awards}</h2>
        {awards.map((a, i) => (
          <details key={a.title}>
            <summary>{t.awardData?.[i]?.[0] || a.title} <small>{a.date}</small></summary>
            <p>{t.awardData?.[i]?.[1] || a.source} — {t.awardData?.[i]?.[2] || a.description}</p>
          </details>
        ))}
      </section>
      <footer id="contato">
        <Letter t={t}/>
        <AlbumLinks t={t}/>
      </footer>
    </main>
  );
}





