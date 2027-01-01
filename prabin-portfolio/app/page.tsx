import { existsSync } from "fs";
import Effects from "./effects";
import { me, jobs, earlier, projects, research, education, skills } from "../content";

const short = ["E-government in Kathmandu","Digital public health","Programme monitoring","Workflows & automation","AI support assistant","Mapping for disaster response"];

function Art({ i }: { i: number }) {
  const n = [0,1,2,3,4,5,6,7];
  return <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {i === 0 && n.map(k => <rect key={k} x={40+k*42} y={180-((k*53)%120)-20} width="26" height={((k*53)%120)+20} />)}
    {i === 1 && <polyline points="0,120 90,120 120,60 160,180 195,90 220,120 400,120" />}
    {i === 2 && n.map(k => <path key={k} d={`M40 ${40+k*20}H${150+(k*97)%200}`} />)}
    {i === 3 && [60,180,300].map(x => <g key={x}><rect x={x} y="85" width="50" height="50" /><path d={`M${x+50} 110h70`} /></g>)}
    {i === 4 && n.map(k => <g key={k}><path d={`M200 110L${40+k*46} ${k%2?40:180}`} /><circle cx={40+k*46} cy={k%2?40:180} r="7" /></g>)}
    {i === 5 && n.map(k => <ellipse key={k} cx="260" cy="110" rx={20+k*26} ry={12+k*17} />)}
  </svg>;
}

export default function Home() {
  const photo = existsSync("public/portrait.jpg"), cv = existsSync("public/cv.pdf");
  return (<>
    <header className="hero">
      <Effects />
      {photo && <img src="/portrait.jpg" alt={`Portrait of ${me.name}`} width="88" height="88" />}
      <p className="muted">{me.place}</p>
      <h1>{me.name}</h1>
      <p className="role">Digital Government & Technology for Development</p>
      <p className="lead">I help technology work better for organisations and the people they serve.</p>
      <p className="actions"><a className="btn solid" href="#work">View my work</a>
        {cv && <a className="btn" href="/cv.pdf" download>Download CV</a>}
        <a className="btn" href="#contact">Contact me</a><a href={me.linkedin}>LinkedIn</a></p>
    </header>

    <section id="work"><h2>Selected work</h2><div className="grid">
      {projects.map((p,i) => <a className="tile" key={p.slug} href={`/projects/${p.slug}`} data-reveal>{existsSync(`public/projects/${p.slug}.mp4`) ? <video src={`/projects/${p.slug}.mp4`} autoPlay muted loop playsInline aria-hidden="true" /> : existsSync(`public/projects/${p.slug}.jpg`) ? <img src={`/projects/${p.slug}.jpg`} alt="" loading="lazy" /> : <Art i={i} />}<div><h3>{short[i]}</h3><span className="muted">{p.org}</span></div></a>)}
    </div></section>

    <section id="research" className="panel" data-reveal><h2>Research</h2>
      <p className="big">How does e-government change the way a city serves its people?</p>
      <div className="stats"><p><b>113</b>survey respondents</p><p><b>14</b>qualitative interviews</p></div>
      <a href={`/projects/${projects[0].slug}`}>Read the case study</a>
      <details><summary>All research</summary><ul>{research.map(r => <li key={r.title}>{r.link ? <a href={r.link}>{r.title}</a> : r.title}</li>)}</ul></details></section>

    <section id="experience" data-reveal><h2>Experience</h2>
      {jobs.map(([org,role,date,items]) => <details key={org}><summary><h3>{org.split(",")[0]}</h3><span className="muted">{date}</span></summary><p>{role}</p><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></details>)}
      <details><summary><h3>Earlier roles</h3></summary><ul>{earlier.map(x => <li key={x}>{x}</li>)}</ul></details></section>

    <section id="skills"><h2>Skills</h2><div className="cards">
      {Object.entries(skills).slice(0,4).map(([k,v]) => <div className="card" key={k} data-reveal><h3>{k}</h3><div className="chips">{v.split(", ").slice(0,6).map(s => <span key={s}>{s}</span>)}</div></div>)}
    </div></section>

    <section id="about" data-reveal><h2>About</h2>
      <p className="big">I studied computing in Nepal and ICT in Thailand as a King’s Scholar. Today I keep digital operations running at UNITAR.</p>
      <details><summary>Education, certifications and languages</summary><ul>
        {education.map(([d,t,s]) => <li key={d}>{t}. {s} ({d})</li>)}
        <li>Certifications: {skills.Certifications}</li><li>Languages: {skills.Languages}</li></ul></details></section>

    <footer id="contact" data-reveal><h2>Let’s connect.</h2>
      <p className="lead">Explore how technology can make a difference.</p>
      <p className="actions"><a className="btn solid" href={`mailto:${me.email}`}>Email me</a><a className="btn" href={me.linkedin}>LinkedIn</a></p></footer>
  </>);
}
