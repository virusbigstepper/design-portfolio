import type { ReactNode } from "react";

export const MOCK_CSS = `
.mk{--paper:#f4f1ea;--ink:#1a1a1a;--mat:#1b2420;background:#121211;color:#efece5;
  min-height:100dvh;font-family:var(--font-sans);-webkit-font-smoothing:antialiased}

/* ---------------- shared header ---------------- */
.mk-hdr{position:relative;height:58px;display:flex;align-items:center;justify-content:space-between;
  padding:0 34px;z-index:9;font-size:10.5px;color:#98a19a}
.mk-hdr .l{display:flex;align-items:center;gap:8px}
.mk-hdr .l i{width:6px;height:6px;border-radius:50%;background:#7d95ff;display:inline-block}
.mk-hdr .r{display:flex;align-items:center;gap:24px}
.mk-hdr .r span{white-space:nowrap}
.mk-hdr .r b{font-weight:400;color:#b3bbb4}
.mk-tog{width:36px;height:19px;border-radius:10px;background:#efece5;position:relative;flex:0 0 auto}
.mk-tog::after{content:"";position:absolute;right:2px;top:2px;width:15px;height:15px;border-radius:50%;background:#1b2420}

/* ---------------- route 1: type-led hero ---------------- */
.h-type{position:relative;min-height:calc(100dvh - 58px);display:flex;flex-direction:column;justify-content:space-between;
  padding:34px 0 34px;overflow:hidden}
.t-top{padding:0 34px}
.t-eyebrow{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 10px}
.t-eyebrow p{margin:0;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8d968f}
.t-name{font-family:var(--font-display);font-weight:500;letter-spacing:-.055em;line-height:.84;
  font-size:clamp(56px,17.2vw,246px);margin:0;color:#f6f3ec;white-space:nowrap;margin-left:-6px}
.t-dot{color:#7d95ff}
.t-mid{border-top:1px solid rgba(255,255,255,.14);margin:22px 34px 0;padding-top:14px}
.t-bottom{padding:0 34px}
.t-work{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(255,255,255,.14);margin-bottom:20px}
.t-work div{padding:14px 0 0}
.t-work div+div{border-left:1px solid rgba(255,255,255,.1);padding-left:22px}
.t-work small{display:block;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:#6f766f;margin-bottom:10px}
.t-work span{font-family:var(--font-display);font-size:clamp(20px,2.6vw,36px);letter-spacing:-.02em;color:#e7e3da}
.t-what{margin:0;font-size:13px;line-height:1.6;color:#cfc9bd;max-width:34ch}
.t-what b{color:#f6f3ec;font-weight:500}
.t-avail{margin:14px 0 0;font-size:12px;color:#9fb0ff}
.t-quote{margin:0;padding:0 34px;font-family:var(--font-serif);font-size:14px;line-height:1.6;color:#8f978f;max-width:52ch}
.t-quote b{font-weight:400;color:#b3bbb4}

/* ---------------- route 2: objects on the page, name across them ---------------- */
.h-over{position:relative;min-height:calc(100dvh - 58px);overflow:hidden;
  background:radial-gradient(120% 100% at 60% 10%, #1a1a18 0%, #121211 60%)}
.h-over .print{position:absolute;background:var(--paper);padding:7px 7px 0;
  box-shadow:0 30px 60px rgba(0,0,0,.6), 0 4px 10px rgba(0,0,0,.45)}
.h-over .print img{display:block;width:100%;height:auto}
.h-over .print figcaption{font-size:8px;letter-spacing:.09em;text-transform:uppercase;color:#6a6a66;padding:6px 2px 7px}
.ov-a{right:40px;top:36px;width:376px;transform:rotate(-3.4deg);z-index:2}
.ov-b{right:40px;top:326px;width:188px;transform:rotate(4.2deg);z-index:3}
.ov-c{right:286px;top:300px;width:198px;transform:rotate(-6.5deg);z-index:3}
.ov-d{left:34px;bottom:58px;width:206px;height:264px;transform:rotate(2.4deg);z-index:3;
  background:#f1eee5;box-shadow:0 26px 46px rgba(0,0,0,.55), 0 0 0 1px rgba(0,0,0,.2)}
.ov-name{position:absolute;left:26px;top:38%;z-index:6;margin:0;
  font-family:var(--font-display);font-weight:500;letter-spacing:-.055em;line-height:.84;
  font-size:clamp(50px,10.4vw,150px);color:#f6f3ec;white-space:nowrap}
.ov-sub{position:absolute;left:34px;bottom:34px;z-index:6;margin:0;font-size:12px;letter-spacing:.14em;
  text-transform:uppercase;color:#9aa39c}
.ov-avail{position:absolute;right:34px;bottom:34px;z-index:6;margin:0;font-size:12px;color:#9fb0ff}

/* wireframe skeleton on a sheet */
.wf{position:absolute;inset:16px;display:flex;flex-direction:column;gap:7px;z-index:1}
.wf i{display:block;height:6px;border-radius:2px;background:rgba(38,48,58,.2)}
.wf i.w60{width:60%} .wf i.w40{width:40%} .wf i.w80{width:80%}
.wf u{display:block;border-radius:3px;background:rgba(38,48,58,.1);height:34px}
.wf u.tall{height:52px}
.wf u.fill{flex:1;min-height:30px}
.sheet{position:relative;overflow:hidden;background:#f1eee5}
.sheet::before{content:"";position:absolute;inset:0;
  background-image:linear-gradient(to right, rgba(60,80,120,.11) 1px, transparent 1px),
                   linear-gradient(to bottom, rgba(60,80,120,.11) 1px, transparent 1px);
  background-size:13px 13px}

/* ---------------- the mat, now a section of its own ---------------- */
.mat-sec{position:relative;background:#0d0d0c;padding:96px 0 96px}
.mat-head{display:flex;justify-content:space-between;align-items:baseline;padding:0 34px 18px}
.mat-head p{margin:0;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8d968f}
.mat{position:relative;margin:0 32px;height:min(74vh,660px);border-radius:3px;overflow:hidden;
  background:radial-gradient(120% 90% at 16% 6%, rgba(255,255,255,.05), transparent 58%),
             radial-gradient(90% 80% at 92% 104%, rgba(0,0,0,.5), transparent 62%), var(--mat);
  box-shadow:0 40px 90px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.06)}
.mat::before{content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right, rgba(255,255,255,.08) 1px, transparent 1px),
                   linear-gradient(to bottom, rgba(255,255,255,.08) 1px, transparent 1px),
                   linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px),
                   linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px);
  background-size:110px 110px,110px 110px,22px 22px,22px 22px}
.mat .obj{position:absolute;margin:0;z-index:4}
.mat .obj img{display:block;width:100%;height:auto}
.mat .paper{background:var(--paper);padding:7px 7px 0;box-shadow:0 22px 38px rgba(0,0,0,.45),0 3px 8px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.22)}
.mat .paper figcaption{font-size:8px;letter-spacing:.09em;text-transform:uppercase;color:#6a6a66;padding:6px 2px 7px}
.m-a{right:70px;top:60px;width:300px;transform:rotate(-4deg)}
.m-b{right:330px;top:250px;width:140px;transform:rotate(3.6deg)}
.m-c{right:34px;top:262px;width:160px;transform:rotate(-7.2deg)}
.m-sk1{left:44px;top:150px;width:224px;height:288px;transform:rotate(2.2deg);z-index:5}
.m-sk2{left:200px;top:186px;width:204px;height:264px;transform:rotate(-3.4deg);z-index:6}
.m-flow{position:absolute;left:372px;top:120px;width:250px;height:156px;transform:rotate(1.8deg);
  background:#f1eee5;box-shadow:0 18px 30px rgba(0,0,0,.42),0 0 0 1px rgba(0,0,0,.2);
  display:flex;align-items:center;justify-content:center;gap:12px;z-index:4}
.m-flow b{display:block;width:54px;height:38px;border-radius:3px;background:rgba(38,48,58,.12);position:relative}
.m-flow b::after{content:"";position:absolute;left:100%;top:50%;width:12px;height:1px;background:rgba(38,48,58,.3)}
.m-flow b:last-child::after{display:none}
.m-card{position:absolute;left:640px;top:300px;width:196px;transform:rotate(-1.4deg);background:var(--paper);
  color:var(--ink);border-radius:2px;padding:14px 16px 16px;box-shadow:0 18px 30px rgba(0,0,0,.42);z-index:6}
.m-card p{margin:0;font-size:11px;line-height:1.45}
.m-card span{display:block;font-size:8px;letter-spacing:.11em;text-transform:uppercase;color:#8a8a84;margin-bottom:7px}
.m-card b{color:#2447e0;font-weight:500}
.m-cap{position:absolute;left:44px;top:452px;z-index:6;font-size:8px;letter-spacing:.12em;text-transform:uppercase;color:#cfd6cf}

/* ---------------- project sections ---------------- */
.p-sec{position:relative;background:#0d0d0c;padding:96px 0 0 34px;overflow:hidden}
.p-grid{display:grid;grid-template-columns:.86fr 1.14fr;gap:44px;align-items:start}
.p-eyebrow{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8d968f;margin:0}
.p-title{font-family:var(--font-display);font-weight:500;letter-spacing:-.05em;line-height:.9;
  font-size:clamp(46px,7.6vw,116px);color:#f6f3ec;margin:12px 0 0;max-width:11ch}
.p-title span{color:#7d95ff}
.p-client{display:flex;align-items:center;gap:8px;margin:18px 0 0;font-size:10px;
  letter-spacing:.16em;text-transform:uppercase;color:#8d968f}
.p-client i{width:5px;height:5px;border-radius:50%;background:#7d95ff;display:inline-block}
.p-note{font-size:12px;line-height:1.7;color:#a7afa8;margin:18px 0 0;max-width:30ch}
.p-thumbs{display:flex;gap:11px;margin-top:30px}
.p-thumbs img{width:104px;display:block;box-shadow:0 14px 24px rgba(0,0,0,.55)}
.p-right{position:relative;margin-right:-110px}
.p-right img{display:block;width:100%;height:auto;transform:rotate(-.9deg);box-shadow:0 46px 90px rgba(0,0,0,.65)}
.p-foot{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(255,255,255,.12);
  margin:60px 34px 0 0;padding:14px 0 40px}
.p-foot p{margin:0;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#8d968f}
.p-view{color:#9fb0ff;text-decoration:none}

@media (max-width:760px){
  .mk-hdr{height:44px;padding:0 18px;font-size:9px}
  .mk-hdr .l{white-space:nowrap;gap:6px}
  .mk-hdr .r{gap:14px}
  .mk-hdr .r span:nth-child(2),.mk-hdr .r span:nth-child(3){display:none}

  .h-type{min-height:calc(100dvh - 44px);padding:20px 0 22px}
  .t-top{padding:0 18px}
  .t-eyebrow p{font-size:8.5px}
  .t-name{font-size:clamp(44px,14.6vw,60px);white-space:normal;line-height:.94}
  .t-mid{margin:16px 18px 0;padding-top:12px}
  .t-bottom{padding:0 18px}
  .t-work div+div{padding-left:12px}
  .t-work span{font-size:clamp(15px,4.4vw,19px)}
  .t-work small{font-size:8px;margin-bottom:6px}
  .t-what{font-size:11.5px}
  .t-avail{font-size:10.5px;margin-top:10px}
    .t-quote{padding:0 18px;font-size:11px}

  .h-over{min-height:calc(100dvh - 44px)}
  .ov-a{right:10px;top:26px;width:186px}
  .ov-b{display:none}
  .ov-c{right:6px;top:250px;width:118px}
  .ov-d{left:14px;bottom:96px;width:150px;height:192px}
  .ov-name{left:14px;top:34%;font-size:clamp(44px,14.4vw,62px);white-space:normal;line-height:.96}
  .ov-sub{left:16px;bottom:60px;font-size:9px}
  .ov-avail{right:16px;bottom:60px;font-size:9px}

  .mat-sec{padding:56px 0}
  .mat-head{padding:0 18px 12px;flex-direction:column;gap:4px;align-items:flex-start}
  .mat{margin:0 10px;height:min(78vh,600px)}
  .m-a{display:none}
  .m-b{display:none}
  .m-c{display:none}
  .m-flow{display:none}
  .m-sk1{left:14px;top:auto;bottom:96px;width:210px;height:270px}
  .m-sk2{display:none}
  .m-card{left:14px;top:26px;width:200px}
  .m-cap{display:none}

  .p-sec{padding:56px 0 0 18px}
  .p-grid{grid-template-columns:1fr;gap:24px}
  .p-title{font-size:clamp(40px,13vw,58px)}
  .p-note{max-width:none}
  .p-thumbs{margin-top:20px}
  .p-thumbs img{width:calc((100% - 22px)/3);max-width:92px}
  .p-right{margin:0 -18px}
  .p-foot{margin:30px 18px 0 0;padding-bottom:26px}
}
`;

export function MockHeader() {
  return (
    <header className="mk-hdr">
      <div className="l">
        <i /> product &amp; graphic designer
      </div>
      <div className="r">
        <span>♫ play music</span>
        <span>view resume ↗</span>
        <span>
          <b>nileshranjan2005@gmail.com</b>
        </span>
        <span className="mk-tog" />
      </div>
    </header>
  );
}

function Wire() {
  return (
    <div className="wf">
      <i className="w40" />
      <u className="tall" />
      <i className="w80" />
      <i className="w60" />
      <u />
      <u />
      <i className="w80" />
      <u className="fill" />
    </div>
  );
}

/* route 1: type does the work, nothing behind it */
export function HeroType() {
  return (
    <section className="h-type">
      <div className="t-top">
        <div className="t-eyebrow">
          <p>portfolio — 2025</p>
          <p>delhi, india</p>
        </div>
        <h1 className="t-name">
          nilesh ranjan<span className="t-dot">.</span>
        </h1>
        <div className="t-mid">
          <p className="t-what">
            third-year student, designing <b>product interfaces</b> and the brands around them.
          </p>
          <p className="t-avail">open to internship opportunities.</p>
        </div>
      </div>
      <div className="t-bottom">
        <div className="t-work">
          <div>
            <small>01</small>
            <span>brand book</span>
          </div>
          <div>
            <small>02</small>
            <span>visual archive</span>
          </div>
          <div>
            <small>03</small>
            <span>carousels</span>
          </div>
        </div>
        <p className="t-quote">
          What is the meaning of &quot;strength&quot;? It&apos;s to have a mind that does not sway, while
          continuing to move forward and charge. <b>Takehiko Inoue, Vagabond 36</b>
        </p>
      </div>
    </section>
  );
}

/* route 2: the same work sitting straight on the page, name running across it */
export function HeroOverlay() {
  return (
    <section className="h-over">
      <figure className="print ov-a">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/gravity-brand-book/mark.png" alt="" />
        <figcaption>gravity — brand book</figcaption>
      </figure>
      <figure className="print ov-b">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/gravity-carousels/c1-3.png" alt="" />
      </figure>
      <figure className="print ov-c">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/visual-archive/jb-2.png" alt="" />
      </figure>
      <div className="sheet ov-d">
        <Wire />
      </div>
      <h1 className="ov-name">
        nilesh ranjan<span className="t-dot">.</span>
      </h1>
      <p className="ov-sub">product designer</p>
      <p className="ov-avail">open to internship opportunities.</p>
    </section>
  );
}

/* the mat, reworked as a section rather than the hero */
export function MatSection() {
  return (
    <section className="mat-sec">
      <div className="mat-head">
        <p>the desk — work in progress</p>
        <p>wireframes, brand book, prints</p>
      </div>
      <div className="mat">
        <div className="sheet m-sk1">
          <Wire />
        </div>
        <div className="sheet m-sk2">
          <Wire />
        </div>
        <div className="m-flow">
          <b />
          <b />
          <b />
        </div>
        <p className="m-cap">trip planner — wireframes</p>
        <figure className="obj paper m-a">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gravity-brand-book/mark.png" alt="" />
          <figcaption>gravity — brand book</figcaption>
        </figure>
        <figure className="obj paper m-b">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/gravity-carousels/c1-3.png" alt="" />
        </figure>
        <figure className="obj paper m-c">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/visual-archive/jb-2.png" alt="" />
        </figure>
        <div className="m-card">
          <span>status</span>
          <p>
            open to <b>internship opportunities.</b>
          </p>
        </div>
      </div>
    </section>
  );
}

function Project({
  n,
  eyebrow,
  title,
  client,
  note,
  big,
  bigAlt,
  thumbs,
  foot,
  action,
}: {
  n: string;
  eyebrow: string;
  title: string;
  client: string;
  note: string;
  big: string;
  bigAlt: string;
  thumbs: string[];
  foot: string;
  action: string;
}) {
  return (
    <section className="p-sec">
      <div className="p-grid">
        <div>
          <p className="p-eyebrow">
            {n} — {eyebrow}
          </p>
          <h2 className="p-title">
            {title}
            <span>.</span>
          </h2>
          <p className="p-client">
            <i /> {client}
          </p>
          <p className="p-note">{note}</p>
          <div className="p-thumbs">
            {thumbs.map((t) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={t} src={t} alt="" />
            ))}
          </div>
        </div>
        <figure className="p-right">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={big} alt={bigAlt} />
        </figure>
      </div>
      <div className="p-foot">
        <p>{foot}</p>
        <p className="p-view">{action}</p>
      </div>
    </section>
  );
}

export function ProjectSections(): ReactNode {
  return (
    <>
      <Project
        n="01"
        eyebrow="identity system"
        title="brand book"
        client="gravity"
        note="a forty-page book: the mark, its clearspace, the two colours and the type."
        big="/images/gravity-brand-book/typography.png"
        bigAlt="brand book typography page"
        thumbs={[
          "/images/gravity-brand-book/mark.png",
          "/images/gravity-brand-book/colour-primary.png",
          "/images/gravity-brand-book/clearspace.png",
        ]}
        foot="01 — brand book"
        action="view project →"
      />
      <Project
        n="02"
        eyebrow="visual archive"
        title="visual archive"
        client="posters & edits, 2025"
        note="sixty pieces made for the love of it, one grid, no client."
        big="/images/visual-archive/jb-2.png"
        bigAlt="poster"
        thumbs={[
          "/images/visual-archive/donda-2.png",
          "/images/visual-archive/frank.png",
          "/images/visual-archive/teleport.jpg",
        ]}
        foot="02 — visual archive"
        action="explore →"
      />
      <Project
        n="03"
        eyebrow="social media"
        title="carousels"
        client="gravity"
        note="a year of social built on one voice, one grid and two colours."
        big="/images/gravity-carousels/c1-3.png"
        bigAlt="social carousel"
        thumbs={[
          "/images/gravity-carousels/c1-2.png",
          "/images/gravity-carousels/c2-2.png",
          "/images/gravity-carousels/c1-4.png",
        ]}
        foot="03 — carousels"
        action="view project →"
      />
    </>
  );
}
