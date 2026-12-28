import "./globals.css";
import { me } from "../content";
const description = me.intro;
export const metadata = { title: { default: `${me.name} | E-Governance & Digital Transformation`, template: `%s | ${me.name}` }, description, openGraph: { title: me.name, description, type: "website" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" suppressHydrationWarning><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Inter+Tight:wght@500;600&display=swap" />
    <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}" }} />
  </head><body>
    <a className="skip" href="#main">Skip to content</a>
    <nav><a href="/"><b>{me.name}</b></a><div>
      {["about","experience","projects","research","contact"].map(s => <a key={s} href={`/#${s}`}>{s[0].toUpperCase()+s.slice(1)}</a>)}
      <button id="theme">Change theme</button></div></nav>
    <main id="main">{children}</main>
    <script dangerouslySetInnerHTML={{ __html: "document.getElementById('theme').onclick=function(){var d=document.documentElement.dataset,t=d.theme==='dark'?'light':'dark';d.theme=t;try{localStorage.theme=t}catch(e){}}" }} />
  </body></html>);
}
