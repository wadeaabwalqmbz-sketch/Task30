import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [state, setState] = useState({ data: null, loading: true, error: false });
  useEffect(() => {
    const ctrl = new AbortController();
    setState({ data: null, loading: true, error: false });
    fetch(url, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((data) => setState({ data, loading: false, error: false }))
      .catch((e) => { if (e.name !== "AbortError") setState({ data: null, loading: false, error: true }); });
    return () => ctrl.abort();
  }, [url]);
  return state;
}
