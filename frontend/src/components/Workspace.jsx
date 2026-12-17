import { useEffect, useState } from "react";
import { ArrowLeftRight, Check, Copy, History, Languages, Loader2, Trash2, Volume2, X } from "lucide-react";
import { getLanguages, translateText } from "../services/api.js";
import useHistory from "../hooks/useHistory.js";

const MAX = 5000;
const FALLBACK = [["en", "English"], ["hi", "Hindi"], ["bn", "Bengali"], ["es", "Spanish"], ["fr", "French"], ["de", "German"]];

function speak(text, lang) {
  if (!text || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (lang && lang !== "auto") u.lang = lang;
  window.speechSynthesis.speak(u);
}

function Select({ value, onChange, langs, auto, label }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-violet-500/20 bg-white px-3 py-2.5 text-sm font-medium text-ink focus:border-violet-500">
      {auto && <option value="auto">Detect language</option>}
      {langs.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
    </select>
  );
}

export default function Workspace() {
  const [sourceLangs, setSourceLangs] = useState(FALLBACK.map(([code, name]) => ({ code, name })));
  const [targetLangs, setTargetLangs] = useState(FALLBACK.map(([code, name]) => ({ code, name })));
  const [source, setSource] = useState("auto");
  const [target, setTarget] = useState("hi");
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [detected, setDetected] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const { items, add, clear } = useHistory();

  useEffect(() => {
    getLanguages().then((data) => {
      setSourceLangs(data.source_languages || []);
      setTargetLangs(data.target_languages || []);
      setTarget((data.target_languages || []).some((x) => x.code === "HI") ? "HI" : (data.target_languages?.[0]?.code || "EN-US"));
    }).catch(() => setError("Could not load DeepL languages. Showing a short default list."));
  }, []);

  const name = (c) => [...sourceLangs, ...targetLangs].find((l) => l.code === c)?.name || c;

  async function run(e) {
    e?.preventDefault();
    if (!text.trim()) { setError("Enter some text to translate."); return; }
    setLoading(true); setError(""); setResult(null);
    try {
      const r = await translateText(text, source, target);
      setResult(r);
      setDetected(r.source);
      add({ text, translated: r.translated_text, source: r.source, target: r.target });
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  }

  function swap() {
    const currentSource = source === "auto" ? (result?.source || detected) : source;
    if (!currentSource) return;

    // DeepL may use different source/target variants (for example EN vs EN-US).
    const nextSource = sourceLangs.find((l) => l.code === target)
      || sourceLangs.find((l) => l.code.split("-")[0] === target.split("-")[0]);
    const nextTarget = targetLangs.find((l) => l.code === currentSource)
      || targetLangs.find((l) => l.code.split("-")[0] === currentSource.split("-")[0]);
    if (!nextSource || !nextTarget) {
      setError("This language pair cannot be swapped because DeepL does not support both directions.");
      return;
    }
    setSource(nextSource.code);
    setTarget(nextTarget.code);
    if (result) { setText(result.translated_text); setResult(null); }
  }

  function clearAll() { setText(""); setResult(null); setError(""); setDetected(""); }

  async function copy() {
    try { await navigator.clipboard.writeText(result.translated_text); setCopied(true); setTimeout(() => setCopied(false), 1500); }
    catch { setError("Copy failed. Select the text and copy it manually."); }
  }

  const btn = "rounded-lg p-2 text-ink/70 transition hover:bg-lav hover:text-violet-600 disabled:opacity-40";

  return (
    <div className="mx-auto max-w-5xl">
      <form onSubmit={run} className="rounded-3xl bg-white p-4 shadow-xl shadow-violet-900/10 sm:p-6">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          <Select label="Source language" value={source} onChange={setSource} langs={sourceLangs} auto />
          <button type="button" onClick={swap} aria-label="Swap languages" className="rounded-full border border-violet-500/20 p-2.5 text-violet-600 transition hover:bg-lav">
            <ArrowLeftRight size={18} />
          </button>
          <Select label="Target language" value={target} onChange={setTarget} langs={targetLangs} />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-violet-500/15 p-3 focus-within:border-violet-500">
            <textarea value={text} maxLength={MAX} onChange={(e) => setText(e.target.value)} rows={8} aria-label="Text to translate"
              onKeyDown={(e) => (e.ctrlKey || e.metaKey) && e.key === "Enter" && run()}
              placeholder="Type or paste text. Ctrl+Enter translates." className="min-h-[10rem] flex-1 resize-none bg-transparent text-base outline-none placeholder:text-ink/40" />
            <div className="mt-2 flex items-center justify-between text-xs text-ink/60">
              <span>{detected && source === "auto" ? `Detected: ${name(detected)}` : ""}</span>
              <span className="flex items-center gap-1">
                {text.length}/{MAX}
                <button type="button" className={btn} aria-label="Listen to original" disabled={!text} onClick={() => speak(text, source === "auto" ? detected : source)}><Volume2 size={16} /></button>
                <button type="button" className={btn} aria-label="Clear" disabled={!text && !result} onClick={clearAll}><X size={16} /></button>
              </span>
            </div>
          </div>

          <div aria-live="polite" className="flex flex-col rounded-2xl bg-lav p-3">
            <div className="min-h-[10rem] flex-1 whitespace-pre-wrap text-base">
              {loading ? <span className="flex items-center gap-2 text-violet-600"><Loader2 className="animate-spin" size={18} /> Translating…</span>
                : result ? result.translated_text
                : <span className="flex items-center gap-2 text-ink/50"><Languages size={18} /> Your translation appears here.</span>}
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-ink/60">
              <span>{result ? `${name(result.source)} → ${name(result.target)}` : ""}</span>
              <span className="flex gap-1">
                <button type="button" className={btn} aria-label="Listen to translation" disabled={!result} onClick={() => speak(result.translated_text, result.target)}><Volume2 size={16} /></button>
                <button type="button" className={btn} aria-label="Copy translation" disabled={!result} onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />}</button>
              </span>
            </div>
          </div>
        </div>

        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <button type="submit" disabled={loading}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-60 sm:w-auto">
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Languages size={18} />} Translate
        </button>
      </form>

      <section aria-label="Translation history" className="mt-6 rounded-3xl bg-white/70 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold"><History size={18} className="text-violet-600" /> History</h3>
          {items.length > 0 && <button onClick={clear} className="flex items-center gap-1 text-sm text-ink/60 hover:text-violet-600"><Trash2 size={14} /> Clear history</button>}
        </div>
        {items.length === 0 ? <p className="mt-3 text-sm text-ink/60">Translations you run are saved in this browser.</p> : (
          <ul className="mt-3 grid gap-2 md:grid-cols-2">
            {items.map((h) => (
              <li key={h.id}>
                <button onClick={() => { setText(h.text); setSource(h.source); setTarget(h.target); setResult({ translated_text: h.translated, source: h.source, target: h.target }); setError(""); }}
                  className="w-full rounded-xl bg-white p-3 text-left text-sm transition hover:ring-2 hover:ring-violet-500/40">
                  <span className="block truncate font-medium">{h.text}</span>
                  <span className="block truncate text-ink/60">{h.translated}</span>
                  <span className="text-xs text-violet-600">{name(h.source)} → {name(h.target)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
