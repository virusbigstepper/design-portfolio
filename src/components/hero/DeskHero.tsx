"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Folder from "@/components/hero/folder/Folder";
import { MACOS_FOLDER_BLUE, buildPalette } from "@/components/hero/folder/folderTheme";
import { useRouter } from "next/navigation";
import { FAV_CLIPS } from "@/components/hero/Wordmark";
import { ScrollDepth } from "@/components/hero/ScrollDepth";
import { Birds } from "@/components/hero/Birds";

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
  background-position:calc(-1px + var(--sy,0) * .35px) calc(-1px + var(--sy,0) * .35px);
  display:grid;grid-template-rows:auto 1fr auto;overflow:hidden}
/* MOCK: the hero as three depths. The grid moves slowest (0.35 of the page),
   the folder a little slower than the page, the type a touch faster, so a
   scroll separates them instead of dragging one flat sheet. --sy is the
   scroll offset in pixels, written by ScrollDepth. The numbers are the whole
   effect: 0 would put every layer back on the page. */
.dk-hero .name-row{transform:translate3d(0,calc(var(--sy,0) * -.04px),0)}
.dk-hero .hl-wrap{transform:translate3d(0,calc(var(--sy,0) * -.04px),0)}
.dk-hero .dk-stage{transform:translate3d(0,calc(var(--sy,0) * .06px),0)}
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
.o1{left:calc(50% - 330px);top:57%;width:150px}
.o2{left:calc(50% + 198px);top:35%;width:112px;transform:rotate(-9deg);z-index:2}
.o3{left:calc(50% + 236px);top:64%;width:116px;transform:rotate(27deg);z-index:2}
.o4{left:calc(50% + 186px);top:60%;width:146px}
/* the three files now live inside the folder itself (see ProjectPreview):
   on hover they rise out of the pocket, held between the back sheet and the
   front panel, and nothing sits loose in the stage. */
.dk-stage:not(.is-open).is-hover .dk-folder{transform:scale(1.36)}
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
/* the selection box hugs its own words only. The gap before it is the
   sentence's own word space plus a 6px margin: the margin is only there to
   keep the box's handles, which are fixed 5px squares overhanging the border
   by 8.5px, off the word before it. It used to be .62em on top of the word
   space, which at the headline's size added another 26px and left the sentence
   reading as two pieces. Fixed px, not em, because the handles it is clearing
   are fixed px. */
.cv-sel{position:relative;display:inline-block;padding:0 2px;margin-left:6px;margin-right:4px;
  line-height:1.06}
.cv-sel::after{content:"";position:absolute;inset:-6px 1px -6px -6px;border:1px solid var(--acc);border-radius:1px}
.hnd{position:absolute;width:5px;height:5px;background:var(--bg);border:1px solid var(--acc);z-index:2}
/* the handles sit just inside the box's corners: nothing of the box or its
   handles hangs into the line below */
/* centred on the box's corners, half in and half out, the way a Figma handle
   straddles the corner: 5px squares on the border, never on a glyph */
.hnd.tl{left:-8.5px;top:-8.5px}
.hnd.tr{right:-1.5px;top:-8.5px}
.hnd.bl{left:-8.5px;bottom:-8.5px}
.hnd.br{right:-1.5px;bottom:-8.5px}
/* The greeting line above the name: his portrait, then hello, i'm. */
.hello-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 12px 5px 5px;border-radius:9999px;
  border:1px solid var(--line);background:color-mix(in srgb,var(--bg) 70%,transparent);
  font-family:var(--font-sans);font-size:13px;letter-spacing:.01em;color:var(--mut);white-space:nowrap}
.hello-pill img{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none}
.name-row{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;flex-wrap:nowrap}
.name-row .dk-name{margin:0}
.name-row .dk-name{flex:none}
@media (max-width:760px){
  .name-row{gap:11px}
  .hello-pill{font-size:11px;gap:6px;padding:4px 10px 4px 4px}
  .hello-pill img{width:26px;height:26px}
}
.hl{margin:8px auto 0;max-width:720px;font-family:var(--font-serif);font-weight:400;letter-spacing:-.02em;
  line-height:1.58;font-size:clamp(24px,3.2vw,42px);color:var(--ink)}
.hl em{font-style:italic}
.hl mark{background:#ffd2e6;color:#1b1a17;padding:0 6px;border-radius:2px;display:inline-block;line-height:1.04}
.hl-wrap{position:relative;max-width:760px;margin:0 auto}
.hl-wrap .h-arrow-anchor{display:inline-block;vertical-align:baseline;margin-left:13px}
.hl-sub{margin:10px auto 0;max-width:640px;font-family:var(--font-sans);font-size:clamp(12px,1.35vw,16px);
  letter-spacing:-.005em;color:var(--mut)}
@media (max-width:760px){
  .hl{font-size:clamp(18px,4.9vw,24px);line-height:1.7}
  .hl .cv-sel::after{inset:-6px 1px -6px -6px}
  .hl .h-arrow-anchor{margin-left:13px}
  .hl-sub{font-size:12px;max-width:330px}
}
.cv-c{margin:8px 0 0;font-family:var(--font-sans);font-size:clamp(14px,1.5vw,20px);letter-spacing:-.01em;color:var(--ink)}
.cv-c mark{background:#ffd2e6;color:#1b1a17;padding:1px 6px;border-radius:2px}
html[data-theme="dark"] .dk .cv-c mark{background:#ffd2e6;color:#1b1a17}
.cv-more{display:inline-flex;align-items:center;gap:7px;margin-left:12px;padding:0;border:0;background:none;
  font:inherit;font-size:.82em;letter-spacing:.02em;color:var(--acc);cursor:pointer;vertical-align:.06em}
.cv-more .arw{display:inline-block;transition:transform .2s cubic-bezier(.2,.85,.25,1)}
.cv-more:hover .arw{transform:translateX(3px)}
/* ---------- about state: folder away, name right, photo and copy in ---------- */
/* the sequence: the scene clears, the name slides right, the photo arrives,
   then the copy. Each step is its own transition, timed in the component. */
.dk-canvas,.dk-stage{transition:opacity .3s ease,transform .3s ease}
.dk-hero.clearing .dk-canvas,.dk-hero.clearing .dk-stage{opacity:0;transform:translateY(10px);pointer-events:none}
.dk-name{transition:transform .55s cubic-bezier(.2,.85,.25,1)}
.dk-eyebrow{transition:opacity .28s ease}
.dk-hero.about .dk-eyebrow{opacity:0}
.dk-about{display:none}
.dk-hero.about .dk-canvas{display:none}
.dk-hero.about .dk-stage{display:none}
.ab-el{opacity:0;transform:translateY(14px);
  transition:opacity .45s ease,transform .45s cubic-bezier(.2,.85,.25,1)}
/* the photo turns in from the side, echoing the flip it holds */
.ab-photo{transform:perspective(1100px) translateY(16px) rotateY(-16deg)}
.dk-about.ph .ab-photo,.dk-about.cp .ab-el{opacity:1;transform:none}
.dk-about.cp .ab-el{transition-delay:var(--d,0ms)}
.dk-hero.about .dk-about{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:clamp(28px,4vw,64px);
  align-items:start;max-width:900px;margin:0 auto;padding:clamp(18px,3vw,40px) 0 0;text-align:left}
.dk-photo{margin:0;width:100%;max-width:300px;perspective:900px;cursor:pointer}
.dk-photo .card{position:relative;transform-style:preserve-3d;transition:transform 650ms cubic-bezier(.33,0,.67,1)}
.dk-photo.flipped .card{transform:rotateY(180deg)}
.dk-photo img{display:block;width:100%;height:auto;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:0 2px 12px rgba(0,0,0,.08)}
.dk-photo .back{position:absolute;inset:0;transform:rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
.dk-photo .back img{height:100%;object-fit:cover}
.dk-photo figcaption{margin:10px 0 0;font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--mut)}
.dk-about h2{margin:0 0 14px;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--mut);font-weight:400}
.dk-about p.bio{margin:0;font-family:var(--font-serif);font-size:clamp(17px,1.6vw,23px);line-height:1.45;color:var(--ink);max-width:52ch}
.dk-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 28px;margin:26px 0 0;padding:20px 0 0;
  border-top:1px solid transparent;transition:border-color .3s ease .2s}
.dk-about.cp .dk-facts{border-top-color:var(--line)}
.dk-facts div{margin:0}
.dk-facts dt{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:var(--mut);margin:0 0 6px}
.dk-facts dd{margin:0;font-size:13px;line-height:1.5;color:var(--ink)}
.dk-xp{display:block}
/* the way out sits at the top of the about state, over the name, so it cannot
   read as part of the photo it used to sit under */
.dk-back-row{max-width:900px;margin:0 auto;padding:0 0 18px;text-align:left}
.dk-back-row .dk-back{margin:0;animation:bfade .35s ease both}
@keyframes bfade{from{opacity:0}to{opacity:1}}
.dk-back{margin:0 0 18px;padding:0;border:0;background:none;font:inherit;font-size:11px;letter-spacing:.14em;
  text-transform:uppercase;color:var(--mut);cursor:pointer}
.dk-back:hover{color:var(--ink)}
.cv-rule{display:block;width:1px;height:22px;margin:18px auto 0;background:var(--line)}
/* the link that opens the about state: an arrow on its own, and the pill with
   the arrow on a white dot once the pointer is on it. The anchor holds the
   line's width fixed, so the pill grows out of the arrow into the space to its
   right instead of pushing the sentence sideways. The pill is a hover state and
   nothing else, so coming back out of the about state always lands on the arrow. */
/* the arrow is part of the sentence: a 14px inline box that starts 13px after the
   full stop, its centre on the x-height of that last line. The button inside is
   only a hit area, so it can never push the arrow out to the right edge. */
.h-arrow-anchor{position:relative;display:inline-block;width:14px;height:.48em;
  margin-left:13px;vertical-align:baseline}
/* MOCK: the pill is sized around the circle rather than the circle filling the
   pill. 46 tall with a 34px circle leaves 6px of air above and below it, and the
   same 6px on its right, so the circle reads as a disc sitting in the pill
   instead of the pill's edge. The label gets 18px on its left and 11px of gap,
   so it is centred in the space the circle leaves. */
.h-arrow{position:absolute;left:-8px;top:50%;transform:translateY(-50%);
  display:inline-flex;align-items:center;justify-content:center;gap:0;
  border:0;padding:0 3px;height:46px;border-radius:999px;background-color:rgba(47,91,255,0);color:var(--acc);
  cursor:pointer;white-space:nowrap;font-family:var(--font-sans);font-size:13px;font-weight:500;letter-spacing:.01em;
  transition:background-color .2s ease,color .18s ease,
    padding .3s cubic-bezier(.4,0,.2,1),gap .3s cubic-bezier(.4,0,.2,1)}
.h-arrow .ic{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;flex:none;
  border-radius:50%;background-color:transparent;transition:background-color .2s ease}
.h-arrow svg{display:block;width:20px;height:20px;flex:none;transform:translateX(.25px)}
.h-arrow .lbl{display:inline-block;max-width:0;overflow:hidden;white-space:nowrap;
  transition:max-width .3s cubic-bezier(.4,0,.2,1)}
/* the pill only exists where a pointer can hover: on a phone the arrow is the
   control, and a tap goes straight to the about state */
@media (hover:hover){
  .h-arrow:hover,.h-arrow:focus-visible{padding:0 6px 0 18px;gap:11px;
    background-color:var(--acc);color:#fff;outline:none}
  .h-arrow:hover .lbl,.h-arrow:focus-visible .lbl{max-width:64px}
  .h-arrow:hover .ic,.h-arrow:focus-visible .ic{background-color:#fff;color:var(--acc)}
}
@media (max-width:760px){
  /* the arrow reads the same size, but the button around it is a 44px target */
  .h-arrow-anchor{margin-left:13px;width:14px;height:.48em}
  .h-arrow{left:-13px;top:50%;width:44px;height:44px;padding:0}
  .h-arrow svg{width:18px;height:18px}
}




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
  /* the fixed virus mark sits in the bottom-right corner of the viewport, so the
     copy keeps a gutter on that side and a run of space under the last line */
  .dk-hero.about .dk-about{grid-template-columns:minmax(0,1fr);gap:20px;padding-top:14px;
    padding-right:54px;padding-bottom:84px}
  .dk-photo{max-width:170px}
  .dk-about p.bio{font-size:15px}
  .dk-facts{grid-template-columns:minmax(0,1fr);gap:14px;margin-top:18px;padding-top:14px}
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
  /* same 6px: the handles it clears are fixed px, so the margin that clears
     them does not need to grow with the type */
  .cv-sel{margin-left:6px}
}

@media (max-width:760px){
}

/* ---------- birds (MOCK) ---------- */
/* The real birds from the reference clip, cut out and packed into a sprite
   strip. Each one flies its own slow path through the white around the type
   and fades in and out at the ends of that path, so the loop has no seam.
   z-index 3 puts them behind the folder (4) and the type (6). One opacity on
   the layer sets how loudly the whole flock speaks. */
.dk-birds{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden;
  opacity:.72;transition:opacity .3s ease}
.dk-birds .b{position:absolute;left:var(--x);top:var(--y);
  width:var(--s);height:calc(var(--s) * .667);
  background-image:url(/images/birds-flock.png);background-size:400% 100%;background-repeat:no-repeat;
  animation:dk-b-fly var(--d) linear var(--delay) infinite,
            dk-b-flap var(--flap) steps(1,end) var(--delay) infinite}
@keyframes dk-b-fly{
  0%{transform:translate3d(0,0,0);opacity:0}
  10%{opacity:1}
  86%{opacity:1}
  100%{transform:translate3d(var(--travel),var(--rise),0);opacity:0}}
@keyframes dk-b-flap{
  0%{background-position:0 0}
  25%{background-position:33.33% 0}
  50%{background-position:66.66% 0}
  75%{background-position:100% 0}
  100%{background-position:0 0}}
html[data-theme="dark"] .dk-birds{filter:invert(1) brightness(1.15)}
.dk-hero.about .dk-birds,.dk-hero.clearing .dk-birds{opacity:0}

/* desktop: the white either side of the type and the folder */
.dk-birds .b:nth-child(1){--x:40px;--y:26%;--travel:240px;--rise:-120px}
.dk-birds .b:nth-child(2){--x:120px;--y:40%;--travel:210px;--rise:-100px}
.dk-birds .b:nth-child(3){--x:60px;--y:14%;--travel:260px;--rise:-130px}
.dk-birds .b:nth-child(4){--x:150px;--y:52%;--travel:190px;--rise:-90px}
.dk-birds .b:nth-child(5){--x:1100px;--y:18%;--travel:260px;--rise:-120px}
.dk-birds .b:nth-child(6){--x:1180px;--y:34%;--travel:210px;--rise:-100px}

@media (max-width:760px){
  /* on a phone there is no white beside the type, so the flock flies through
     the band between the headline and the folder and thins to four */
  .dk-birds .b:nth-child(1){--x:-20px;--y:25%;--travel:380px;--rise:-60px}
  .dk-birds .b:nth-child(2){--x:30px;--y:31%;--travel:340px;--rise:-50px}
  .dk-birds .b:nth-child(3){--x:120px;--y:27%;--travel:320px;--rise:-55px}
  .dk-birds .b:nth-child(4){--x:200px;--y:35%;--travel:300px;--rise:-45px}
  .dk-birds .b:nth-child(5),.dk-birds .b:nth-child(6){display:none}
}

@media (prefers-reduced-motion:reduce){
  .dk-birds{display:none}
}
`;

const FILES = [
  { no: "01", name: "identity system", img: "/images/gravity-brand-book/cover.png", cls: "dk-a", href: "/work/gravity-identity" },
  { no: "02", name: "social media carousels", img: "/images/gravity-carousels/c1-3.png", cls: "dk-b", href: "/work/gravity-carousels" },
  { no: "03", name: "visual archive", img: "/images/visual-archive/jb-2.png", cls: "dk-c", href: "/archive" },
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



/* The hero headline is one string, so a different line can be dropped in
   without touching the markup. The selection box and the pink highlight find
   their phrases inside that string. */
const HEADLINE =
  "I design product interfaces, and the brand systems they sit inside.";

function HeadlineParts({ text }: { text: string }) {
  const targets = [
    { phrase: "product interfaces", kind: "box" as const },
    { phrase: "brand systems", kind: "mark" as const },
  ];
  const parts: React.ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length) {
    let next: { i: number; t: (typeof targets)[number] } | null = null;
    for (const t of targets) {
      const i = rest.indexOf(t.phrase);
      if (i >= 0 && (!next || i < next.i)) next = { i, t };
    }
    if (!next) {
      parts.push(rest);
      break;
    }
    if (next.i > 0) parts.push(rest.slice(0, next.i));
    const seg = rest.slice(next.i, next.i + next.t.phrase.length);
    parts.push(
      next.t.kind === "box" ? (
        <span key={key++} className="cv-sel">
          {seg}
          <i className="hnd tl" />
          <i className="hnd tr" />
          <i className="hnd bl" />
          <i className="hnd br" />
        </span>
      ) : (
        <mark key={key++}>{seg}</mark>
      )
    );
    rest = rest.slice(next.i + next.t.phrase.length);
  }
  return <>{parts}</>;
}

function DeskHeroInner({ variant = "b", hv = "1" }: { variant?: "a" | "b"; hv?: string }) {
  // out[i] === true means section i is out on the page; false means it is inside the folder.
  const [out, setOut] = useState<boolean[]>([false, false, false]);
  const [phase, setPhase] = useState<"rest" | "ring">("rest");
  const [hover, setHover] = useState(false);
  /* rest → clearing (scene fades) → name (name slides right) → photo → copy */
  const [aboutStage, setAboutStage] = useState<"rest" | "clearing" | "name" | "photo" | "copy">("rest");
  const [nameDx, setNameDx] = useState(0);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  /* MOCK: the hero element, so the scroll depth layer can publish --sy on it. */
  const heroRef = useRef<HTMLElement | null>(null);
  const aboutTimers = useRef<number[]>([]);
  const inAbout = aboutStage === "name" || aboutStage === "photo" || aboutStage === "copy";
  const [flipped, setFlipped] = useState(false);
  /* MOCK: which favourite the back face is showing, and a key that restarts
     the cycle whenever he taps. */
  const [favIdx, setFavIdx] = useState(0);
  /* MOCK: where the name's TEXT starts inside its box, so the doodle under it
     can sit on the text's left edge rather than the box's. */
  const [nameTextX, setNameTextX] = useState(0);
  const [nameTextW, setNameTextW] = useState(0);
  const [hov, setHov] = useState<number | null>(null);
  /* The cards rise out of the pocket on hover only. Touch devices have no
     hover, and tapping the folder opens it, so the peek stays off there. */
  const [canHover, setCanHover] = useState(false);

  const router = useRouter();
  const folderRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const slotPos = useRef<{ x: number; y: number }[]>([{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }]);
  const drag = useRef<{ i: number; el: HTMLDivElement; x0: number; y0: number; moved: boolean } | null>(null);
  const pull = useRef<{ x0: number; y0: number; active: boolean; idx: number } | null>(null);
  /* Which gesture last pressed the folder, and what the stage was doing at that
     moment. A phone can deliver an extra pointerup (and the compatibility
     events around it) for one tap, and each stray up used to toggle the stage
     again, so the folder opened and shut in the same gesture. Only a pointerup
     that belongs to a pointerdown on the folder can change anything, and a
     gesture that opened the folder can never also close it. */
  const press = useRef<{ id: number; opened: boolean } | null>(null);
  /* when the last open/close was triggered, so an impatient second tap cannot
     reverse a toggle that is still animating */
  const lastToggle = useRef(0);

  const palette = buildPalette(MACOS_FOLDER_BLUE);

  useEffect(() => {
    const mq = window.matchMedia("(hover:hover) and (pointer:fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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
      /* a section that was put back is left visibility:hidden by swallow();
         without this reset the second open renders the cards invisibly */
      el.style.visibility = "visible";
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

  /* One tap, one toggle. On a phone the tap has to answer immediately: there is
     no hover fan to sink first, and the 260ms that the desktop needs to put the
     fan away reads as "nothing happened", which invites a second tap that then
     closes what the first one just opened. Taps that land while a toggle is
     still settling are ignored rather than reversing it. */
  const toggleSettling = () => performance.now() - lastToggle.current < 620;

  const openRing = () => {
    if (phase === "ring") return;
    if (toggleSettling()) return;
    lastToggle.current = performance.now();
    setHover(false); // the fan sinks back into the folder first
    const delay = canHover ? 260 : 0;
    if (delay === 0) {
      setOut([true, true, true]);
      setPhase("ring");
      return;
    }
    window.setTimeout(() => {
      setOut([true, true, true]);
      setPhase("ring");
    }, delay);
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
    if (toggleSettling()) return;
    lastToggle.current = performance.now();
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
    press.current = { id: e.pointerId, opened: false };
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

  const onFolderUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const pressed = press.current;
    press.current = null;
    /* an up with no down of its own on the folder, or the up that already
       opened it, changes nothing */
    if (!pressed || pressed.id !== e.pointerId) return;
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

  /* Where the name has to travel so its right edge lines up with the page's
     right edge. Measured from the text itself, not the block, because the h1
     is a full-width box with centred text. */
  const measureName = () => {
    const el = nameRef.current;
    if (!el) return;
    /* The heading must not move while it is measured. Zeroing the transform to
       read the name's real position re-ran its 550ms slide, and on a phone that
       is exactly what made the name recoil when the address bar collapsed on
       scroll. So the offset already applied is read off the inline style and
       subtracted from the measured rects instead. */
    const applied = /translateX\((-?[\d.]+)px\)/.exec(el.style.transform);
    const dx = applied ? parseFloat(applied[1]) : 0;
    const range = document.createRange();
    /* measure the name's own text, not the whole heading box */
    const parts = [...el.childNodes];
    if (parts.length) {
      range.setStartBefore(parts[0]);
      range.setEndAfter(parts[parts.length - 1]);
    } else {
      range.selectNodeContents(el);
    }
    const text = range.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    setNameTextX(Math.round(text.left - box.left));
    setNameTextW(Math.round(text.width));
    const hero = el.closest(".dk-hero") as HTMLElement | null;
    if (!hero) return;
    /* the name goes left, its left edge on the about grid's left edge, so it
       sits over the photo column instead of travelling to the right. */
    const hr = hero.getBoundingClientRect();
    const cs = getComputedStyle(hero);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const contentW = hr.width - padL - padR;
    const gridW = Math.min(900, contentW);
    const gridLeft = hr.left + padL + Math.max(0, (contentW - gridW) / 2);
    setNameDx(Math.round(gridLeft - (text.left - dx)));
  };

  const clearAboutTimers = () => {
    aboutTimers.current.forEach((t) => window.clearTimeout(t));
    aboutTimers.current = [];
  };

  const openAbout = () => {
    clearAboutTimers();
    setFlipped(false);
    setFavIdx(0);
    /* the offset is measured once the about layout is on the page, not before
       it: measuring in the hero's resting layout put the name in the wrong
       place, and the next resize then moved it again. */
    setNameDx(0);
    setAboutStage("clearing");
    aboutTimers.current = [
      window.setTimeout(() => setAboutStage("name"), 340),
      window.setTimeout(() => setAboutStage("photo"), 940),
      window.setTimeout(() => setAboutStage("copy"), 1380),
    ];
  };

  const closeAbout = () => {
    clearAboutTimers();
    setFlipped(false);
    setAboutStage("clearing");
    aboutTimers.current = [window.setTimeout(() => setAboutStage("rest"), 40)];
  };

  useEffect(() => () => clearAboutTimers(), []);

  /* His photo is the resting state. Nothing flips on its own: a click shows one
     of his favourites with its caption, the next click goes back to the photo,
     and the click after that picks a fresh favourite. The favourites are warmed
     while about is open so the first flip never stutters. */
  useEffect(() => {
    if (!inAbout) return;
    FAV_CLIPS.forEach((f) => {
      if (f.img) { const i = new window.Image(); i.src = f.img; }
      else if (f.v) { const v = document.createElement("video"); v.preload = "auto"; v.muted = true; v.src = f.v; }
    });
  }, [inAbout]);

  /* MOCK: while the about state is open the rest of the page is out of the
     way, so scrolling inside about never turns up the quote or the work.
     Everything is restored the moment he goes back. */
  useEffect(() => {
    const hero = document.querySelector(".dk-hero") as HTMLElement | null;
    if (!hero) return;
    if (!inAbout) {
      document.querySelectorAll("[data-about-hidden]").forEach((el) => el.removeAttribute("data-about-hidden"));
      return;
    }
    /* walk up from the hero and hide every branch that is not on its path, at
       every level, so nothing else on the page can be reached by scrolling */
    const keep = (el: Element) =>
      el.matches("header") || el.querySelector("header") || el.tagName === "SCRIPT" || el.tagName === "STYLE";
    let node: HTMLElement = hero;
    while (node.parentElement && node.parentElement !== document.body) {
      const parent: HTMLElement = node.parentElement;
      [...parent.children].forEach((el) => {
        if (el === node) return;
        if (keep(el)) return;
        el.setAttribute("data-about-hidden", "");
      });
      node = parent;
    }
  }, [inAbout]);

  /* One click, one state: photo → a favourite → photo → a different favourite.
     The pick is random each time it enters the favourite state, never the same
     one twice in a row. */
  const tapPhoto = () => {
    if (flipped) {
      setFlipped(false);
      return;
    }
    setFavIdx((i) => {
      if (FAV_CLIPS.length < 2) return i;
      let n = i;
      while (n === i) n = Math.floor(Math.random() * FAV_CLIPS.length);
      return n;
    });
    setFlipped(true);
  };

  useEffect(() => {
    if (aboutStage !== "name") return;
    const id = window.requestAnimationFrame(() => measureName());
    return () => window.cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aboutStage]);

  useEffect(() => {
    if (!inAbout) return;
    /* A phone's address bar collapsing on scroll fires resize with the same
       width. That is not a layout change, and re-measuring on it made the name
       slide again on the way back up, so only a real width change measures. */
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      measureName();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inAbout]);

  return (
    <section
      ref={heroRef}
      className={`dk-hero hv-${hv}${inAbout ? " about" : ""}${aboutStage === "clearing" ? " clearing" : ""}`}
    >
      <ScrollDepth host={heroRef} />
      <Birds />
      <div className={`dk-top dk-top-${variant}`}>
        {inAbout ? (
          <div className="dk-back-row">
            <button type="button" className="dk-back" onClick={closeAbout}>
              ← back to the work
            </button>
          </div>
        ) : null}
        <div className="name-row">
          {inAbout ? null : (
            <span className="hello-pill">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/personal/nilesh-photo.JPG" alt="" />
              <span>hi, i&apos;m</span>
            </span>
          )}
        <h1
          className="dk-name"
          ref={nameRef}
          style={inAbout && nameDx ? { transform: `translateX(${nameDx}px)` } : undefined}
        >
          nilesh ranjan<span>.</span>
        </h1>
        </div>
        <div className="dk-canvas">
          <>
            <div className="hl-wrap">
              <p className="hl">
                <HeadlineParts text={HEADLINE} />
                <span className="h-arrow-anchor">
                <button
                  type="button"
                  className="h-arrow"
                  onClick={openAbout}
                  aria-label="Know more about me"
                >
                  <span className="lbl">about me</span>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 12h15.5" />
                      <path d="M13.4 6 19.6 12l-6.2 6" />
                    </svg>
                  </span>
                </button>
                </span>
              </p>
            </div>
          </>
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
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setHov(i); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") setHov((h) => (h === i ? null : h)); }}
            onPointerDown={(e) => onItemDown(e, i)}
            onPointerMove={onItemMove}
            onPointerUp={onItemUp}
            onPointerCancel={onItemUp}
          >
            <span className="no">{f.no}</span>
            <div className="ico">
              <img src={f.img} alt="" />
            </div>
            <p className="lbl">{f.name}</p>
          </div>
        ))}


        <div
          ref={folderRef}
          className="dk-folder"
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover(false); }}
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
            <Folder
              slots={SLOT_IMGS.map((src, i) => (out[i] ? null : slotNode(src, i))).filter(Boolean) as React.ReactNode[]}
              palette={palette}
              peek={canHover && hover && !anyOut}
            />
          </motion.div>
        </div>
      </div>

      <div
        className={
          "dk-about" +
          (aboutStage === "photo" || aboutStage === "copy" ? " ph" : "") +
          (aboutStage === "copy" ? " cp" : "")
        }
      >
        <div>
          <figure
            className={"dk-photo ab-el ab-photo" + (flipped ? " flipped" : "")}
            onClick={tapPhoto}
            aria-label="Flip the photo"
          >
            <div className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/personal/nilesh-photo.JPG" alt="Nilesh Ranjan" width={1280} height={1280} />
              <div className="back">
                {FAV_CLIPS[favIdx].v ? (
                  <video
                    key={favIdx}
                    className="fav-media"
                    src={FAV_CLIPS[favIdx].v}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img key={favIdx} className="fav-media" src={FAV_CLIPS[favIdx].img} alt="" />
                )}
              </div>
            </div>
            <figcaption>
              {flipped ? `a favourite of mine · ${FAV_CLIPS[favIdx].t}` : "that's me · tap to flip"}
            </figcaption>
          </figure>
        </div>
        <div>
          <h2 className="ab-el" style={{ "--d": "70ms" } as React.CSSProperties}>
            about
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/doodles/asterisk.png" alt="" aria-hidden="true" className="ab-doodle" />
          </h2>
          <p className="bio ab-el" style={{ "--d": "140ms" } as React.CSSProperties}>
            I&apos;m Nilesh, a designer in Delhi. Three years of graphic design behind me, a B.Tech in
            information technology in front of me, and most of what I know learned by making things
            and putting them in front of people.
          </p>
          <dl className="dk-facts">
            <div className="ab-el" style={{ "--d": "210ms" } as React.CSSProperties}>
              <dt>tools</dt>
              <dd>Figma, Photoshop, Illustrator, Canva</dd>
            </div>
            <div className="ab-el" style={{ "--d": "280ms" } as React.CSSProperties}>
              <dt>studying</dt>
              <dd>B.Tech IT, BPIT, third year</dd>
            </div>
            <div className="ab-el" style={{ "--d": "350ms" } as React.CSSProperties}>
              <dt>experience</dt>
              <dd>
                <span className="dk-xp">Gravity — Jul 2026 – Nov 2026</span>
                <span className="dk-xp">Freelance — 2022 – Present</span>
              </dd>
            </div>
            <div className="ab-el" style={{ "--d": "420ms" } as React.CSSProperties}>
              <dt>right now</dt>
              <dd>Open to internship opportunities</dd>
            </div>
            <div className="ab-el" style={{ "--d": "490ms" } as React.CSSProperties}>
              <dt>elsewhere</dt>
              <dd className="dk-socials">
                <a href="https://www.instagram.com/virusbigstepper/" target="_blank" rel="noopener noreferrer" className="interactive">
                  instagram
                </a>
                <a href="https://www.linkedin.com/in/nilesh-ranjan-1177742a0/" target="_blank" rel="noopener noreferrer" className="interactive">
                  linkedin
                </a>
                <a href="https://www.behance.net/virusdzns" target="_blank" rel="noopener noreferrer" className="interactive">
                  behance
                </a>
                <a href="https://x.com/virusbackatit" target="_blank" rel="noopener noreferrer" className="interactive">
                  x
                </a>
                <a href="https://www.pinterest.com/virusbigstepper/" target="_blank" rel="noopener noreferrer" className="interactive">
                  pinterest
                </a>
              </dd>
            </div>
          </dl>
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
