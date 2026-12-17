import { useCallback, useState } from "react";

const KEY = "glossa-history";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

export default function useHistory() {
  const [items, setItems] = useState(read);
  const save = (list) => { setItems(list); try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const add = useCallback((item) => save([{ ...item, id: Date.now() }, ...read()].slice(0, 20)), []);
  const clear = useCallback(() => save([]), []);
  return { items, add, clear };
}
