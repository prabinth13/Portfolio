import { existsSync } from "fs";
import Effects from "./effects";
import { me, jobs, earlier, projects, research, education, skills } from "../content";

const short = ["E-government in Kathmandu","Digital public health","Programme monitoring","Workflows & automation","AI support assistant","Mapping for disaster response"];

export default function Home() {
  const photo = existsSync("public/portrait.jpg"), cv = existsSync("public/cv.pdf");
  return (<>
    <header className="hero">
      <Effects />
      {photo && <img src="/portrait.jpg" alt={`Portrait of ${me.name}`} width="88" height="88" />}
      <p className="muted">{me.place}</p>
      <h1 aria-label={me.name}>{me.name.split(" ").map((word,w) => <span className="word" aria-hidden="true" key={word}>{[...word].map((ch,i) => <i key={i} style={{ animationDelay: `${(w*6+i)*45}ms` }}>{ch}</i>)}</span>)}</h1>
      <p className="role">Digital Government & Technology for Development</p>
      <p className="lead">I help technology work better for organisations and the people they serve.</p>
      <p className="actions"><a className="btn solid" href="#work">View my work</a>
        {cv && <a className="btn" href="/cv.pdf" download>Download CV</a>}
        <a className="btn" href="#contact">Contact me</a><a href={me.linkedin}>LinkedIn</a></p>
    </header>

    <section id="work"><h2>Selected work</h2><div className="grid">
      {projects.map((p,i) => <a className="tile" key={p.slug} href={`/projects/${p.slug}`} data-reveal>{existsSync(`public/projects/${p.slug}.mp4`) ? <video src={`/projects/${p.slug}.mp4`} autoPlay muted loop playsInline aria-hidden="true" /> : existsSync(`public/projects/${p.slug}.jpg`) ? <img src={`/projects/${p.slug}.jpg`} alt="" loading="lazy" /> : <img src={`/art/${p.slug}.svg`} alt="" />}<div><h3>{short[i]}</h3><span className="muted">{p.org}</span></div></a>)}
    </div></section>

    <section id="research"><h2>My research</h2><div className="papers">
      {research.map(r => <article className="paper" key={r.title} data-reveal><span className="muted">{[r.publisher,r.date].filter(Boolean).join(" · ")}</span><h3>{r.title}</h3>{r.authors && <p className="muted">{r.authors}</p>}{r.abstract && <p>{r.abstract}</p>}{r.link && <a href={r.link}>Read the paper →</a>}</article>)}
    </div></section>

    <section id="experience" data-reveal><h2>Experience</h2>
      {jobs.map(([org,role,date,items]) => <details key={org}><summary><h3>{org.split(",")[0]}</h3><span className="muted">{date}</span></summary><p>{role}</p><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></details>)}
      <details><summary><h3>Earlier roles</h3></summary><ul>{earlier.map(x => <li key={x}>{x}</li>)}</ul></details></section>

    <section id="skills"><h2>Skills</h2><div className="cards">
      {Object.entries(skills).slice(0,4).map(([k,v]) => <div className="card" key={k} data-reveal><h3>{k}</h3><div className="chips">{v.split(", ").slice(0,6).map(s => <span key={s}>{s}</span>)}</div></div>)}
    </div></section>

    <section id="about" data-reveal><h2>About</h2>
      <p className="big">I studied computing in Nepal and ICT in Thailand as a King’s Scholar. Today I support the technology side of the merger that formed UNICLI.</p>
      <details><summary>Education, certifications and languages</summary><ul>
        {education.map(([d,t,s]) => <li key={d}>{t}. {s} ({d})</li>)}
        <li>Certifications: {skills.Certifications}</li><li>Languages: {skills.Languages}</li></ul></details></section>

    <footer id="contact" data-reveal><h2>Let’s connect.</h2>
      <p className="lead">Explore how technology can make a difference.</p>
      <p className="actions"><a className="btn solid" href={`mailto:${me.email}`}>Email me</a><a className="btn" href={me.linkedin}>LinkedIn</a></p></footer>
  </>);
}
