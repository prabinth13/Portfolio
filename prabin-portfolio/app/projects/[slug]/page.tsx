import { notFound } from "next/navigation";
import { projects } from "../../../content";
type P = { params: Promise<{ slug: string }> };
const find = async ({ params }: P) => { const { slug } = await params; return projects.find(p => p.slug === slug); };
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata(props: P) { const p = await find(props); return { title: p?.title, description: p?.challenge }; }
export default async function Project(props: P) {
  const p = await find(props);
  if (!p) notFound();
  return (<article className="case"><a href="/#projects">Back to projects</a><h1>{p.title}</h1><p className="lead">{p.org}</p>
    {[["My role",p.role],["Context and challenge",p.challenge],["My contribution",p.contribution],["Technologies and methods",p.methods],["Outcomes and impact",p.outcome]].map(([h,t]) => <section key={h}><h2>{h}</h2><div><p>{t}</p></div></section>)}
    <div className="placeholder">Screenshot or diagram to be added (public material only)</div></article>);
}
