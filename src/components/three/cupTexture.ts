import type { CupDesign } from "@/content/cupDesigns";
import { Y_PATH } from "@/components/art/YMark";

const cssVar = (name: string, fallback: string) => {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.body).getPropertyValue(name).trim();
  return v || fallback;
};

/** Draws the printed wrap for a cup (1024×512, horizontal centre faces the viewer). */
export function drawCupTexture(d: CupDesign): HTMLCanvasElement {
  const W = 1024, H = 512;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const display = cssVar("--font-display", "sans-serif");
  const serif = cssVar("--font-serif", "serif");

  g.fillStyle = d.body;
  g.fillRect(0, 0, W, H);

  switch (d.pattern) {
    case "type": {
      g.fillStyle = d.ink;
      g.globalAlpha = 0.16;
      g.font = `800 58px ${display}`;
      for (let r = 0; r < 9; r++) {
        const off = r % 2 ? -60 : 0;
        for (let x = off; x < W; x += 260) g.fillText("Y NOT?", x, 60 + r * 56);
      }
      g.globalAlpha = 1;
      break;
    }
    case "stripes":
      [40, 68, 96, H - 110, H - 82, H - 54].forEach((y, i) => {
        g.fillStyle = i % 3 === 1 ? d.accent : d.ink;
        g.fillRect(0, y, W, 12);
      });
      break;
    case "checker": {
      g.fillStyle = d.ink;
      const s = 32;
      for (let x = 0; x < W; x += s) for (let y = 0; y < 96; y += s) if (((x + y) / s) % 2 === 0) g.fillRect(x, y, s, s);
      for (let x = 0; x < W; x += s) for (let y = H - 128; y < H; y += s) if (((x + y) / s) % 2 === 0) g.fillRect(x, y, s, s);
      break;
    }
    case "beans":
      g.fillStyle = d.ink;
      g.globalAlpha = 0.22;
      for (let i = 0; i < 46; i++) {
        const x = (i * 197) % W, y = (i * 113) % H;
        g.save();
        g.translate(x, y);
        g.rotate(i);
        g.beginPath();
        g.ellipse(0, 0, 14, 20, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
      g.globalAlpha = 1;
      break;
    case "dots":
      g.fillStyle = d.accent;
      for (let r = 0; r < 9; r++) for (let x = (r % 2) * 32; x < W; x += 64) {
        g.beginPath();
        g.arc(x, 30 + r * 58, 11, 0, Math.PI * 2);
        g.fill();
      }
      break;
    case "wave":
      g.strokeStyle = d.accent;
      g.lineWidth = 12;
      g.lineCap = "round";
      [56, 100, H - 100, H - 56].forEach((y) => {
        g.beginPath();
        for (let x = 0; x <= W; x += 8) g.lineTo(x, y + Math.sin(x / 28) * 12);
        g.stroke();
      });
      break;
    default:
      g.fillStyle = d.accent;
      g.fillRect(0, H - 70, W, 16);
      g.fillRect(0, H - 46, W, 6);
  }

  // Y label, centred
  g.save();
  g.translate(W / 2 - 115, 110);
  g.scale(2.3, 2.3);
  const p = new Path2D(Y_PATH);
  g.fillStyle = d.ink;
  g.strokeStyle = d.ink;
  g.lineWidth = 5;
  g.lineJoin = "round";
  g.fill(p);
  g.restore();
  g.fillStyle = d.ink;
  g.font = `italic 44px ${serif}`;
  g.textAlign = "center";
  g.fillText("guiltfree", W / 2, 400);

  // Paper: fine fibre noise plus a faint vertical seam where the wrap overlaps (at the back).
  const img = g.getImageData(0, 0, W, H);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 9;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  const seam = g.createLinearGradient(0, 0, 14, 0);
  seam.addColorStop(0, "rgba(0,0,0,.18)");
  seam.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = seam;
  g.fillRect(0, 0, 14, H);
  // printed paper never reaches pure flat colour at the rim and base
  const shade = g.createLinearGradient(0, 0, 0, H);
  shade.addColorStop(0, "rgba(0,0,0,.10)");
  shade.addColorStop(0.08, "rgba(0,0,0,0)");
  shade.addColorStop(0.92, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,.12)");
  g.fillStyle = shade;
  g.fillRect(0, 0, W, H);
  return c;
}

/** Grayscale fibre map used as a bump map so the paper catches light unevenly. */
export function drawPaperBump(): HTMLCanvasElement {
  const W = 512, H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * W, y = Math.random() * H, l = 4 + Math.random() * 14;
    g.strokeStyle = `rgba(${Math.random() > 0.5 ? "255,255,255" : "0,0,0"},${0.05 + Math.random() * 0.08})`;
    g.lineWidth = 0.6 + Math.random() * 0.8;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + l * Math.cos(i), y + l * Math.sin(i) * 0.4);
    g.stroke();
  }
  return c;
}

/** Pebbled leather grain for the charm. */
export function drawLeatherBump(): HTMLCanvasElement {
  const S = 256;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080";
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * S, y = Math.random() * S, r = 1.2 + Math.random() * 2.8;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(255,255,255,.35)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

/** Two-part shadow: a tight dark contact ring under the base and a soft wide falloff. */
export function drawShadowTexture(): HTMLCanvasElement {
  const S = 256, m = S / 2;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  const soft = g.createRadialGradient(m, m, 0, m, m, m);
  soft.addColorStop(0, "rgba(40,22,14,.42)");
  soft.addColorStop(0.45, "rgba(40,22,14,.16)");
  soft.addColorStop(1, "rgba(40,22,14,0)");
  g.fillStyle = soft;
  g.fillRect(0, 0, S, S);
  const contact = g.createRadialGradient(m, m, m * 0.3, m, m, m * 0.42);
  contact.addColorStop(0, "rgba(20,10,6,.75)");
  contact.addColorStop(1, "rgba(20,10,6,0)");
  g.fillStyle = contact;
  g.beginPath();
  g.arc(m, m, m * 0.42, 0, Math.PI * 2);
  g.fill();
  return c;
}
