import { useState } from "react";
import { Clock, Copy, Globe2, Languages, Menu, ScanSearch, Volume2, Zap, X } from "lucide-react";
import Workspace from "./components/Workspace.jsx";

const FEATURES = [
  [Zap, "Instant Translation", "Translate text in seconds from one clean workspace."],
  [Globe2, "Multiple Languages", "Languages load live from the translation service."],
  [ScanSearch, "Automatic Detection", "Leave the source on Detect and GLOSSA AI finds it."],
  [Volume2, "Text-to-Speech", "Hear the original and the translation read aloud."],
  [Clock, "Translation History", "Reopen recent translations, saved only in your browser."],
  [Copy, "Easy Copy and Share", "Copy the result to your clipboard in one click."],
];
const NAV = [["Home", "#home"], ["Features", "#features"], ["About", "#about"]];

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div id="home">
      <header className="sticky top-0 z-10 bg-navy text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="flex items-center gap-2 text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-600"><Languages size={18} /></span> GLOSSA AI
          </a>
          <ul className="hidden gap-6 text-sm sm:flex">{NAV.map(([n, h]) => <li key={n}><a className="hover:text-violet-300" href={h}>{n}</a></li>)}</ul>
          <button className="sm:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </nav>
        {open && <ul className="space-y-3 px-4 pb-4 sm:hidden">{NAV.map(([n, h]) => <li key={n}><a onClick={() => setOpen(false)} href={h}>{n}</a></li>)}</ul>}
      </header>

      <main>
        <section className="bg-gradient-to-b from-navy to-[#2A1B5E] px-4 pb-32 pt-16 text-center text-white">
          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">Words Connect Us. Languages Shouldn’t Divide Us.</h1>
          <p className="mx-auto mt-4 max-w-xl text-white/75">GLOSSA AI uses DeepL to translate text between supported languages with automatic source detection, speech playback and private browser history. Every Language Has a Story. Understand Them All.</p>
        </section>

        <section className="-mt-24 px-4"><Workspace /></section>

        <section id="features" className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-2xl font-bold">What you can do</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(([Icon, t, d]) => (
              <div key={t} className="rounded-2xl bg-white p-5 shadow-sm">
                <Icon className="text-violet-600" size={22} />
                <h3 className="mt-3 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-ink/70">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-3xl px-4 pb-20">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-3 text-ink/80">GLOSSA AI is a web app that sends your text securely to the DeepL translation API through its own FastAPI backend. Your API key stays on the server and is never exposed in the browser. If DeepL is unavailable or a usage limit is reached, GLOSSA AI displays an error instead of showing a made-up result.</p>
        </section>
      </main>

      <footer className="bg-navy px-4 py-8 text-sm text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 sm:flex-row">
          <div><p className="font-semibold text-white">GLOSSA AI</p><p>AI language translation tool.</p></div>
          <p>Built with React, Vite, Tailwind CSS, FastAPI and DeepL API.<br />© {new Date().getFullYear()} GLOSSA AI</p>
        </div>
      </footer>
    </div>
  );
}
