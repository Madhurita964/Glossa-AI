const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

async function request(path, options) {
  let res;
  try {
    res = await fetch(BASE + path, { headers: { "Content-Type": "application/json" }, ...options });
  } catch {
    throw new Error("Cannot reach the GLOSSA AI server. Check your connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const d = data.detail;
    throw new Error(typeof d === "string" ? d : Array.isArray(d) ? "Enter some text to translate." : "Something went wrong.");
  }
  return data;
}

export const getLanguages = () => request("/api/languages");
export const translateText = (text, source, target) =>
  request("/api/translate", { method: "POST", body: JSON.stringify({ text, source, target }) });
