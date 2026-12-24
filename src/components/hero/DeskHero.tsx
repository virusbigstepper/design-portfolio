"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Folder from "@/components/hero/folder/Folder";
import { MACOS_FOLDER_BLUE, buildPalette } from "@/components/hero/folder/folderTheme";
import { useRouter } from "next/navigation";

export const DESK_CSS = `
.dk{--bg:#ffffff;--ink:#1b1a17;--mut:#6f6a5e;--line:rgba(27,26,23,.2);--card:#fdfbf5;--acc:#2f5bff;
  background:var(--bg);color:var(--ink);min-height:100dvh;font-family:var(--font-sans);
  -webkit-font-smoothing:antialiased;overflow-x:hidden}
.dk{--gridA:rgba(27,26,23,.007);--gridB:rgba(27,26,23,.013)}
html[data-theme="dark"] .dk{--bg:#121211;--ink:#efece5;--mut:#8d968f;--line:rgba(255,255,255,.14);
  --card:#1a1b18;--acc:#7d95ff;--gridA:rgba(255,255,255,.01);--gridB:rgba(255,255,255,.017)}
.dk .mk-hdr{color:var(--mut)}
.dk .mk-hdr .l i{background:var(--acc)}
.dk .mk-hdr .r b{color:var(--ink)}
.dk.dk-dark .mk-tog{background:#efece5}
.dk:not(.dk-dark) .mk-tog{background:#1b1a17}
.dk:not(.dk-dark) .mk-tog::after{background:#ffffff}

/* ---------- hero ---------- */
.dk-hero{position:relative;min-height:calc(100dvh - 58px);padding:18px 34px 30px;
  background-image:
    linear-gradient(to right, var(--gridA) 1px, transparent 1px),
    linear-gradient(to bottom, var(--gridA) 1px, transparent 1px),
    linear-gradient(to right, var(--gridB) 1px, transparent 1px),
    linear-gradient(to bottom, var(--gridB) 1px, transparent 1px);
  background-size:10px 10px,10px 10px,100px 100px,100px 100px;
  background-position:-1px -1px;
  display:grid;grid-template-rows:auto 1fr auto;overflow:hidden}
.dk-top{text-align:center;position:relative;z-index:6}
.dk-eyebrow{display:flex;justify-content:space-between;margin:16px 0 0}
.dk-eyebrow p{margin:0;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--mut)}
.dk-name{font-family:var(--font-display);font-weight:500;letter-spacing:-.045em;line-height:.9;
  font-size:clamp(40px,5.4vw,76px);margin:0;color:var(--ink)}
.dk-name span{color:var(--acc)}
/* b: the name sits at the very top edge, the meta line becomes its caption */
.dk-top-b{padding-top:0}
.dk-top-b .dk-name{font-size:clamp(44px,6vw,84px)}
.dk-top-b .dk-eyebrow{justify-content:center;gap:14px;margin-top:14px}
.dk-top-b .dk-eyebrow p{font-size:9px;letter-spacing:.22em}

.dk-stage{position:relative;display:flex;align-items:center;justify-content:center;z-index:4}
.dk-stage.is-open .dk-peek,.dk-stage.is-open .dk-peek.up{opacity:0;pointer-events:none;transition:opacity .35s ease}
.dk-stage.is-open .dk-hot{pointer-events:none}
.o1{left:calc(50% - 330px);top:57%;width:150px}
.o2{left:calc(50% + 198px);top:35%;width:112px;transform:rotate(-9deg);z-index:2}
.o3{left:calc(50% + 236px);top:64%;width:116px;transform:rotate(27deg);z-index:2}
.o4{left:calc(50% + 186px);top:60%;width:146px}
/* the three files waiting inside, clear of the tab so nothing is sliced by its step */
.dk-peek{position:absolute;top:calc(50% - 188px);width:92px;height:118px;z-index:1;--y:200px;background:var(--card);
  border:1px solid rgba(27,26,23,.2);border-radius:2px;
  box-shadow:0 12px 24px -10px rgba(20,18,12,.34),0 1px 0 rgba(27,26,23,.06);
  opacity:0;pointer-events:none;
  transform:translateY(var(--y,0)) rotate(var(--r,0deg));cursor:pointer;
  transition:transform .26s cubic-bezier(.2,.85,.25,1),box-shadow .26s ease,opacity .16s ease}
.dk-peek img{display:block;width:100%;height:100%;object-fit:cover;object-position:top;opacity:.95}
.dk-peek.p1{left:calc(50% - 168px);top:calc(50% - 198px);--r:-5deg}
.dk-peek.p2{left:calc(50% - 18px);top:calc(50% - 186px);--r:1.5deg}
.dk-peek.p3{left:calc(50% + 78px);top:calc(50% - 182px);--r:4deg}
html[data-theme="dark"] .dk-peek{border-color:rgba(255,255,255,.2)}
.dk-peek.up{--y:-18px;z-index:3;opacity:1;box-shadow:0 26px 34px -12px rgba(20,18,12,.34)}
/* the three come out of the folder on hover, and only then */
@media (hover:hover) and (pointer:fine){
  /* only while the folder is still closed: once the work is laid out,
     hovering or clicking the folder must never bring the cards back */
  .dk-stage:not(.is-open).is-hover .dk-peek,
  .dk-stage:not(.is-open):has(.dk-folder:hover) .dk-peek{--y:0;opacity:1;pointer-events:auto}
}
.dk-hot{position:absolute;top:calc(50% - 188px);height:34px;width:92px;z-index:7;cursor:pointer}
.dk-hot.h1{left:calc(50% - 168px);top:calc(50% - 198px)}
.dk-hot.h2{left:calc(50% - 18px);top:calc(50% - 186px)}
.dk-hot.h3{left:calc(50% + 78px);top:calc(50% - 182px)}
.dk-stage:has(.dk-peek.up) .dk-folder{transform:scale(1.31)}
/* in the spread state the folder still answers the pointer, it just does not
   hand the cards back up */
.dk-stage.is-open.is-hover .dk-folder,.dk-stage.is-open .dk-folder:hover{transform:scale(1.39)}
.dk-folder{z-index:2;transform:scale(1.34);transform-origin:50% 50%;transition:transform .26s cubic-bezier(.2,.85,.25,1);
  touch-action:none;cursor:pointer}
/* the line about him, set like a design still being edited on a canvas */
.dk-canvas{position:relative;margin:22px auto 0;max-width:720px;text-align:center;z-index:6}
.cv-a{margin:0;font-size:9.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--mut)}
.cv-status{display:flex;margin:12px 0 0;align-items:center;justify-content:center;gap:7px;
  font-size:8px;letter-spacing:.18em;text-transform:uppercase;color:var(--mut)}
.cv-status i{width:4px;height:4px;border-radius:50%;background:var(--acc);display:inline-block}
.cv-b{margin:9px 0 0;font-family:var(--font-serif);font-weight:400;letter-spacing:-.02em;line-height:1.12;
  font-size:clamp(24px,3.2vw,42px);color:var(--ink)}
.cv-sel{position:relative;display:inline-block;padding:0 3px}
.cv-sel::after{content:"";position:absolute;inset:-5px -7px;border:1px solid var(--acc);border-radius:1px}
.hnd{position:absolute;width:6px;height:6px;background:var(--bg);border:1px solid var(--acc);z-index:2}
.hnd.tl{left:-10px;top:-8px}
.hnd.tr{right:-10px;top:-8px}
.hnd.bl{left:-10px;bottom:-8px}
.hnd.br{right:-10px;bottom:-8px}
.cv-c{margin:8px 0 0;font-family:var(--font-sans);font-size:clamp(14px,1.5vw,20px);letter-spacing:-.01em;color:var(--ink)}
.cv-c mark{background:#ffd2e6;color:#1b1a17;padding:1px 6px;border-radius:2px}
html[data-theme="dark"] .dk .cv-c mark{background:#ffd2e6;color:#1b1a17}
.cv-caret{display:inline-block;width:1.5px;height:.95em;background:var(--acc);vertical-align:-.12em;margin-left:4px;
  animation:cvblink 1.15s steps(1) infinite}
@keyframes cvblink{50%{opacity:0}}
.cv-rule{display:block;width:1px;height:22px;margin:18px auto 0;background:var(--line)}


  border:1px solid var(--line);border-radius:2px;box-shadow:0 8px 18px rgba(20,18,12,.14);
  transition:opacity .2s ease, transform .26s cubic-bezier(.2,.85,.25,1);opacity:1}
.dk-peek.off{opacity:0}


/* ---------- the three files that come out of the folder ---------- */
.dk-item{position:absolute;width:330px;z-index:5;opacity:0;touch-action:none;
  cursor:grab;user-select:none;-webkit-user-select:none;will-change:transform}
.dk-item.dragging{cursor:grabbing}
.dk-item{transition:transform .2s cubic-bezier(.2,.85,.25,1),opacity .2s ease,box-shadow .2s ease}
.dk-item .ico{transition:border-color .18s ease,box-shadow .18s ease,transform .22s cubic-bezier(.2,.85,.25,1)}
.dk-item .lbl,.dk-item .lbl b{transition:color .25s ease}
/* 1 · lift: the card comes off the surface */
.hv-1 .dk-item.on{transform:translateY(-11px)}
.hv-1 .dk-item.on .ico{border-color:rgba(27,26,23,.4);box-shadow:0 24px 34px -12px rgba(20,18,12,.34)}
/* 2 · focus: the hovered one steps forward, the other two settle back */
.hv-2 .dk-item.on{transform:translateY(-7px) scale(1.05);z-index:8}
.hv-2 .dk-item.on .ico{box-shadow:0 26px 40px -14px rgba(20,18,12,.32)}
.hv-2 .dk-item.dim{transform:scale(.955);opacity:.42}
/* 3 · crop: a closer crop opens inside the card, the folder it came from dips */
.hv-3 .dk-item.on{transform:translateY(-5px)}
.hv-3 .dk-item.on .ico{overflow:hidden}
.hv-3 .dk-item.on .ico img{transform:scale(1.16)}
.hv-3 .dk-item.on .lbl b{color:var(--acc)}
.hv-3 .dk-item.on .no{color:var(--acc)}
.hv-3 .dk-stage:has(.dk-item.on) .dk-folder{transform:scale(1.3)}
.dk-item .ico{position:relative;background:var(--card);border:1px solid var(--line);border-radius:3px;
  padding:5px;box-shadow:0 14px 26px rgba(20,18,12,.16)}
.dk-item .ico img{display:block;width:100%;height:190px;object-fit:cover;object-position:top;pointer-events:none}
.dk-item .ico::after{content:"";position:absolute;right:-1px;top:-1px;width:0;height:0;
  border-left:14px solid transparent;border-bottom:14px solid var(--line)}
.dk-item .lbl{margin:10px 0 0;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink)}
.dk-item .lbl b{display:block;font-weight:400;color:var(--mut);font-size:9px;letter-spacing:.13em;margin-top:4px}
.dk-item .no{position:absolute;left:0;top:-17px;font-size:9px;letter-spacing:.14em;color:var(--mut)}
.dk-a{left:8%;top:0}
.dk-b{right:9%;top:0}
.dk-c{left:5%;top:50%}

/* ---------- sections below: unchanged dark treatment ---------- */
.dk-seam{height:1px;background:var(--line);margin:0 34px}

@media (max-width:760px){
  .dk-hero{min-height:calc(100dvh - 44px);padding:14px 18px 20px;grid-template-rows:auto 1fr auto;
    background-size:8px 8px,8px 8px,80px 80px,80px 80px}
  .dk-top{padding-bottom:30px}
  .dk-eyebrow{margin-top:12px}
  .dk-top-b .dk-name{font-size:clamp(38px,10.4vw,48px)}
  .dk-top-b .dk-eyebrow{margin-top:10px;gap:10px}
  .dk-name{font-size:clamp(34px,9.4vw,44px)}
  .dk-stage{display:block;height:330px;padding-top:0;align-self:center}
  .dk-folder{position:absolute;left:50%;top:62px;transform:translateX(-50%) scale(.78)}
  .hv-3 .dk-stage:has(.dk-item.on) .dk-folder{transform:translateX(-50%) scale(.755)}
  .o1{left:2px;top:150px;width:66px}
  .o2{right:2px;top:186px;width:60px}
  .o3{left:16px;top:318px;width:36px}
  .o4{right:12px;top:340px;width:56px}
  .dk-peek{top:24px;width:62px;height:78px;--y:132px}
  .dk-peek.p1{left:calc(50% - 96px);top:-4px}
  .dk-peek.p2{left:calc(50% - 31px)}
  .dk-peek.p3{left:calc(50% + 34px)}
  .dk-peek.up{--y:-46px}
  .dk-hot{top:24px;height:24px;width:62px}
  .dk-hot.h1{left:calc(50% - 103px);top:-4px}
  .dk-hot.h2{left:calc(50% - 17px)}
  .dk-hot.h3{left:calc(50% + 69px)}
  .dk-stage:has(.dk-peek.up) .dk-folder{transform:translateX(-50%) scale(.765)}
  .dk-stage.is-open.is-hover .dk-folder,.dk-stage.is-open .dk-folder:hover{transform:translateX(-50%) scale(.815)}
  .dk-item{width:150px}
  .dk-item .ico img{height:96px}
  .dk-item .lbl{font-size:8px;margin-top:7px;max-width:116px}
  .dk-item .lbl b{font-size:7.5px}
  .dk-a{left:0;top:0}
  .dk-b{right:0;top:0}
  .dk-c{left:0;margin-left:0;top:190px;bottom:auto}
  .dk-canvas{margin:10px auto 0;max-width:330px}
  .cv-a{font-size:8px;letter-spacing:.2em}
  .cv-b{font-size:clamp(18px,5.4vw,23px);margin-top:7px}
  .cv-c{font-size:clamp(11px,3.2vw,13px);margin-top:6px}
  .hnd{width:5px;height:5px}
}

@media (max-width:760px){
}
`;

const FILES = [
  { no: "01", name: "identity system", client: "gravity", img: "/images/gravity-brand-book/cover.png", cls: "dk-a", href: "/work/gravity-identity" },
  { no: "02", name: "social media carousels", client: "gravity", img: "/images/gravity-carousels/c1-3.png", cls: "dk-b", href: "/work/gravity-carousels" },
  { no: "03", name: "visual archive", client: "selected", img: "/images/visual-archive/jb-2.png", cls: "dk-c", href: "/archive" },
];

// What lives inside the folder. One real piece per section, in section order:
// brand book cover, a carousel, an archive graphic.
const SLOT_IMGS = [
  "/images/gravity-brand-book/cover.png",
  "/images/gravity-carousels/c1-3.png",
  "/images/visual-archive/jb-2.png",
];

const slotNode = (src: string, i: number) => (
  <img
    key={i}
    src={src}
    alt=""
    style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: i === 0 ? "center" : "top" }}
  />
);



function DeskHeroInner({ variant = "b", hv = "1" }: { variant?: "a" | "b"; hv?: string }) {
  // out[i] === true means section i is out on the page; false means it is inside the folder.
  const [out, setOut] = useState<boolean[]>([false, false, false]);
  const [phase, setPhase] = useState<"rest" | "ring">("rest");
  const [hover, setHover] = useState(false);
  const [hov, setHov] = useState<number | null>(null);
  const [peek, setPeek] = useState<number | null>(null);

  const router = useRouter();
  const folderRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const slotPos = useRef<{ x: number; y: number }[]>([{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }]);
  const drag = useRef<{ i: number; el: HTMLDivElement; x0: number; y0: number; moved: boolean } | null>(null);
  const pull = useRef<{ x0: number; y0: number; active: boolean; idx: number } | null>(null);

  const palette = buildPalette(MACOS_FOLDER_BLUE);

  const centreOf = (r: DOMRect) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  const folderCentre = () => {
    const r = folderRef.current!.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * 0.58 };
  };

  // Measure the slots once the ring exists, then fly each file out of the folder.
  useLayoutEffect(() => {
    if (phase !== "ring") return;
    const els = itemRefs.current;
    slotPos.current = els.map((el) => (el ? centreOf(el.getBoundingClientRect()) : { x: 0, y: 0 }));
    const f = folderCentre();
    els.forEach((el, i) => {
      if (!el || !out[i]) return;
      el.style.transition = "none";
      el.style.opacity = "0";
      el.style.transform = `translate(${f.x - slotPos.current[i].x}px, ${f.y - slotPos.current[i].y}px) scale(.1)`;
    });
    const raf = requestAnimationFrame(() => {
      els.forEach((el, i) => {
        if (!el || !out[i]) return;
        el.style.transition = `transform .34s cubic-bezier(.2,.85,.25,1) ${i * 35}ms, opacity .2s ease ${i * 35}ms`;
        el.style.opacity = "1";
        el.style.transform = "";
      });
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const openRing = () => {
    if (phase === "ring") return;
    setHover(false); // the fan sinks back into the folder first
    window.setTimeout(() => {
      setOut([true, true, true]);
      setPhase("ring");
    }, 260);
  };

  const emergeOne = (i: number) => {
    const el = itemRefs.current[i];
    if (!el) return;
    const f = folderCentre();
    const s = slotPos.current[i];
    el.style.transition = "none";
    el.style.visibility = "visible";
    el.style.opacity = "0";
    el.style.transform = `translate(${f.x - s.x}px, ${f.y - s.y}px) scale(.1)`;
    setOut((o) => {
      const n = [...o];
      n[i] = true;
      return n;
    });
    requestAnimationFrame(() => {
      el.style.transition = "transform .34s cubic-bezier(.2,.85,.25,1), opacity .2s ease";
      el.style.opacity = "1";
      el.style.transform = "";
    });
  };

  /* one click on the folder while the work is out puts all of it back, each
     section animating into the folder rather than snapping, then the hero
     returns to its closed state so the next click opens it again. */
  const putAllBack = () => {
    const idxs = out.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    if (!idxs.length) {
      setPhase("rest");
      return;
    }
    idxs.forEach((i, n) => window.setTimeout(() => swallow(i), n * 70));
    window.setTimeout(() => setPhase("rest"), idxs.length * 70 + 460);
  };

  const takeBackOne = () => {
    const idx = out.lastIndexOf(false);
    if (idx >= 0) emergeOne(idx);
  };

  const swallow = (i: number) => {
    const el = itemRefs.current[i];
    if (!el) return;
    const f = folderCentre();
    const s = slotPos.current[i];
    el.style.transition = "transform .24s cubic-bezier(.2,.85,.25,1), opacity .24s ease";
    el.style.transform = `translate(${f.x - s.x}px, ${f.y - s.y}px) scale(.08)`;
    el.style.opacity = "0";
    window.setTimeout(() => {
      el.style.visibility = "hidden";
      el.style.transform = "";
      setOut((o) => {
        const n = [...o];
        n[i] = false;
        return n;
      });
    }, 440);
  };

  /* ---------------- dragging a section ---------------- */
  const onItemDown = (e: React.PointerEvent<HTMLDivElement>, i: number) => {
    if (phase !== "ring" || !out[i]) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    el.style.zIndex = "40";
    el.classList.add("dragging");
    drag.current = { i, el, x0: e.clientX, y0: e.clientY, moved: false };
  };

  const onItemMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) d.moved = true;
    d.el.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
  };

  const onItemUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    d.el.classList.remove("dragging");
    d.el.style.zIndex = "";
    if (!d.moved) {
      d.el.style.transition = "transform .18s ease";
      d.el.style.transform = "";
      router.push(FILES[d.i].href);
      return;
    }
    const f = folderCentre();
    const c = centreOf(d.el.getBoundingClientRect());
    if (Math.hypot(c.x - f.x, c.y - f.y) < 160) {
      swallow(d.i);
    } else {
      d.el.style.transition = "transform .26s cubic-bezier(.2,.85,.25,1)";
      d.el.style.transform = "";
    }
  };

  /* ---------------- pulling one back out of the folder ---------------- */
  const onFolderDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "ring") return;
    /* idx -1 means every section is already out: the pointer can still click
       the folder to put them all back, it just has nothing left to pull. */
    pull.current = { x0: e.clientX, y0: e.clientY, active: false, idx: out.lastIndexOf(false) };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onFolderMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pull.current;
    if (!p || p.idx < 0) return;
    const dx = e.clientX - p.x0;
    const dy = e.clientY - p.y0;
    const el = itemRefs.current[p.idx];
    if (!el) return;
    const f = folderCentre();
    const s = slotPos.current[p.idx];
    if (!p.active) {
      if (Math.hypot(dx, dy) < 10) return;
      p.active = true;
      el.style.visibility = "visible";
      el.style.transition = "none";
      el.style.opacity = "1";
      el.style.zIndex = "40";
      setOut((o) => {
        const n = [...o];
        n[p.idx] = true;
        return n;
      });
    }
    el.style.transform = `translate(${f.x - s.x + dx}px, ${f.y - s.y + dy}px) scale(1)`;
  };

  const onFolderUp = () => {
    if (phase === "rest") {
      openRing();
      return;
    }
    const p = pull.current;
    if (!p) return;
    pull.current = null;
    if (!p.active) {
      putAllBack();
      return;
    }
    const el = itemRefs.current[p.idx];
    if (!el) return;
    el.style.zIndex = "";
    const f = folderCentre();
    const c = centreOf(el.getBoundingClientRect());
    if (Math.hypot(c.x - f.x, c.y - f.y) < 150) {
      el.style.transition = "transform .22s cubic-bezier(.2,.85,.25,1), opacity .22s ease";
      el.style.opacity = "0";
      el.style.transform = `translate(${f.x - slotPos.current[p.idx].x}px, ${f.y - slotPos.current[p.idx].y}px) scale(.08)`;
      window.setTimeout(() => {
        el.style.visibility = "hidden";
        el.style.transform = "";
        setOut((o) => {
          const n = [...o];
          n[p.idx] = false;
          return n;
        });
      }, 400);
    } else {
      el.style.transition = "transform .28s cubic-bezier(.2,.85,.25,1)";
      el.style.transform = "";
    }
  };

  const anyOut = out.some(Boolean);

  return (
    <section className={`dk-hero hv-${hv}`}>
      <div className={`dk-top dk-top-${variant}`}>
        <h1 className="dk-name">
          nilesh ranjan<span>.</span>
        </h1>
        <div className="dk-eyebrow">
          <p>portfolio — 2025</p>
          <p>delhi, india</p>
        </div>
        <div className="dk-canvas">
          <p className="cv-b">
            designing{" "}
            <span className="cv-sel">
              product interfaces
              <i className="hnd tl" />
              <i className="hnd tr" />
              <i className="hnd bl" />
              <i className="hnd br" />
            </span>
          </p>
          <p className="cv-c">
            and the <mark>brands</mark> around them
            <span className="cv-caret" />
          </p>
          <p className="cv-status">
            <i /> open to internship opportunities
          </p>
          <span className="cv-rule" />
        </div>
      </div>

      <div className={"dk-stage" + (hover ? " is-hover" : "") + (anyOut ? " is-open" : "")}>
        {FILES.map((f, i) => (
          <div
            key={f.no}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className={`dk-item ${f.cls}${hov === i ? " on" : ""}${hov !== null && hov !== i ? " dim" : ""}`}
            onPointerEnter={() => setHov(i)}
            onPointerLeave={() => setHov((h) => (h === i ? null : h))}
            onPointerDown={(e) => onItemDown(e, i)}
            onPointerMove={onItemMove}
            onPointerUp={onItemUp}
            onPointerCancel={onItemUp}
          >
            <span className="no">{f.no}</span>
            <div className="ico">
              <img src={f.img} alt="" />
            </div>
            <p className="lbl">
              {f.name}
              <b>{f.client}</b>
            </p>
          </div>
        ))}


        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`dk-peek p${i + 1}${peek === i ? " up" : ""}${phase === "ring" ? " off" : ""}`}
            onPointerEnter={() => setPeek(i)}
            onPointerLeave={() => setPeek((p2) => (p2 === i ? null : p2))}
            aria-hidden="true"
          >
            <img src={SLOT_IMGS[i]} alt="" />
          </div>
        ))}

        {[0, 1, 2].map((i) => (
          <div
            key={`hot-${i}`}
            className={`dk-hot h${i + 1}${peek === i ? " up" : ""}`}
            onPointerEnter={() => setPeek(i)}
            onPointerLeave={() => setPeek((p2) => (p2 === i ? null : p2))}
            onClick={openRing}
          />
        ))}

        <div
          ref={folderRef}
          className="dk-folder"
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onPointerDown={onFolderDown}
          onPointerMove={onFolderMove}
          onPointerUp={onFolderUp}
          onPointerCancel={() => {
            pull.current = null;
          }}
        >
          <motion.div
            initial={false}
            animate="closed"
            style={{ perspective: 1200 }}
          >
            <Folder slots={SLOT_IMGS.map((src, i) => (out[i] ? null : slotNode(src, i))).filter(Boolean) as React.ReactNode[]} palette={palette} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function DeskHero({ variant = "b", hv = "1" }: { variant?: "a" | "b"; hv?: string }) {
  return (
    <div className="dk">
      <style dangerouslySetInnerHTML={{ __html: DESK_CSS }} />
      <DeskHeroInner variant={variant} hv={hv} />
    </div>
  );
}
