export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

/** Traps Tab focus inside `el`. Returns a cleanup. */
export function trapFocus(el: HTMLElement) {
  const sel = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(sel)).filter((n) => n.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  el.addEventListener("keydown", onKey);
  return () => el.removeEventListener("keydown", onKey);
}

/** Makes everything outside `el`'s top-level body child inert. Returns a cleanup. */
export function inertOutside(el: HTMLElement) {
  let top: HTMLElement = el;
  while (top.parentElement && top.parentElement !== document.body) top = top.parentElement;
  const changed: HTMLElement[] = [];
  Array.from(document.body.children).forEach((c) => {
    const n = c as HTMLElement;
    if (n === top || n.tagName === "SCRIPT" || n.hasAttribute("inert")) return;
    n.setAttribute("inert", "");
    changed.push(n);
  });
  return () => changed.forEach((n) => n.removeAttribute("inert"));
}

/** Locks page scroll while an overlay is open and restores position afterwards. */
export function lockScroll() {
  const y = window.scrollY;
  const b = document.body.style;
  const prev = { position: b.position, top: b.top, width: b.width, overflow: b.overflow };
  b.position = "fixed";
  b.top = `-${y}px`;
  b.width = "100%";
  b.overflow = "hidden";
  return () => {
    Object.assign(b, prev);
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    html.style.scrollBehavior = prevBehavior;
  };
}


/**
 * A shuffled deck of indexes 0..n-1. next() never repeats an index until every one has been
 * drawn, reshuffles after that, and never deals the same index twice in a row across reshuffles.
 * Call it only on the client (after mount) so the server render stays deterministic.
 */
export function createDeck(n: number) {
  let order: number[] = [];
  let last = -1;
  const shuffle = () => {
    order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (n > 1 && order[order.length - 1] === last) [order[0], order[order.length - 1]] = [order[order.length - 1], order[0]];
  };
  return {
    next() {
      if (!order.length) shuffle();
      last = order.pop()!;
      return last;
    },
  };
}
