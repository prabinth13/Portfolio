import { existsSync } from "fs";
import { me, about, jobs, earlier, projects, research, education, skills } from "../content";

const nodes = [[60,120],[150,50],[270,90],[340,200],[250,310],[110,280],[200,180]];
const links = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[6,1],[6,3],[6,5]];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id}><h2>{title}</h2><div>{children}</div></section>;
}

export default function Home() {
  const photo = existsSync("public/portrait.jpg"), cv = existsSync("public/cv.pdf");
  return (<>
    <header className="hero"><div>
      <h1>{me.name}</h1><p className="lead">{me.headline}</p><p>{me.intro}</p><p className="muted">{me.more}</p><p className="muted">{me.place}</p>
      <p className="actions"><a className="btn solid" href="#projects">View my work</a>
        {cv && <a className="btn" href="/cv.pdf" download>Download CV</a>}
        <a className="btn" href="#contact">Contact me</a><a href={me.linkedin}>LinkedIn</a></p>
    </div>
    <figure>
      <svg viewBox="0 0 400 360" aria-hidden="true">
        <circle cx="200" cy="180" r="150" /><ellipse cx="200" cy="180" rx="70" ry="150" /><ellipse cx="200" cy="180" rx="150" ry="55" />
        {links.map(([a,b]) => <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />)}
        {nodes.map(([x,y]) => <circle className="node" key={x} cx={x} cy={y} r="5" />)}
      </svg>
      {photo ? <img src="/portrait.jpg" alt={`Portrait of ${me.name}`} width="200" height="250" /> : <span>Portrait to be added</span>}
    </figure></header>

    <Section id="about" title="About">{about.map((t,i) => <p key={t} className={i ? "" : "lead"}>{t}</p>)}</Section>

    <Section id="experience" title="Experience">
      {jobs.map(([org,role,date,items],i) => <details key={org} open={!i}><summary><h3>{org}</h3><span>{date}</span><span className="muted">{role}</span></summary><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></details>)}
      <h4>Earlier experience</h4><ul className="muted">{earlier.map(x => <li key={x}>{x}</li>)}</ul></Section>

    <Section id="projects" title="Projects">
      {projects.map(p => <a className="row" key={p.slug} href={`/projects/${p.slug}`}><h3>{p.title}</h3><span>{p.org}</span><p className="muted">{p.challenge}</p></a>)}</Section>

    <Section id="research" title="Research">
      {research.map((r,i) => <article key={r.title} className={i ? "" : "feature"}><h3>{r.title}</h3><p className="muted">{r.abstract || "Abstract to be added."}<br />{[r.status,r.publisher,r.date].filter(Boolean).join(", ") || "Publication details to be added."}</p>{r.link && <a href={r.link}>Read publication</a>}</article>)}</Section>

    <Section id="education" title="Education">{education.map(([d,t,s]) => <article key={d}><span className="muted">{d}</span><h3>{t}</h3><p>{s}</p></article>)}</Section>

    <Section id="skills" title="Expertise"><dl>{Object.entries(skills).map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Section>

    <footer id="contact"><h2>Let’s connect and explore how technology can make a difference.</h2>
      <p>I’m always interested in connecting with professionals, researchers, and organisations working in digital transformation, e-governance, information management, and technology for development.</p>
      <p className="actions"><a className="btn solid" href={`mailto:${me.email}`}>Email {me.email}</a><a className="btn" href={me.linkedin}>LinkedIn</a></p><p className="muted">{me.place}</p></footer>
  </>);
}
