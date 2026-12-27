<!doctype html><html lang="en" data-theme="dark"><head>

<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Abhilash Narayan — Senior Graphic Designer</title>
<link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#f4f3ef;--fg:#16171a;--mut:#a3a39e;--card:#fff;--ln:#0002;color-scheme:light;--sa:env(safe-area-inset-top,0px)}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0a0a0a;--fg:#f2f2ee;--mut:#8a8080;--card:#171111;--ln:#fff2;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0a0a0a;--fg:#f2f2ee;--mut:#8a8080;--card:#171111;--ln:#fff2;color-scheme:dark}
*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}
body{font:16px/1.5 'DM Sans',system-ui,sans-serif;background:var(--bg);color:var(--fg);overflow-x:hidden}
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
h1,h2,h3,.sg{font-family:'Space Grotesk','DM Sans',sans-serif;letter-spacing:-.03em}
.nav{position:fixed;top:0;left:0;right:0;z-index:30;display:flex;justify-content:space-between;align-items:center;padding:calc(14px + var(--sa)) 4vw 14px;font-size:13px;gap:12px}
.nav nav{margin-left:auto;display:flex;gap:18px;overflow-x:auto;scrollbar-width:none}.nav a{color:inherit;text-decoration:none;white-space:nowrap;opacity:.85}.nav a:hover{opacity:1}
.pill{border:1px solid var(--ln);border-radius:99px;padding:5px 12px;font-size:12px;white-space:nowrap}
.hero{min-height:100vh;display:grid;grid-template-columns:1.1fr 1fr;align-items:center;padding:110px 6vw 60px;gap:4vw;position:relative}
.eyebrow{font-size:12px;display:flex;gap:8px;align-items:center;margin-bottom:22px}.eyebrow i{width:7px;height:7px;border-radius:50%;background:#2fd06a;box-shadow:0 0 0 0 #2fd06a88;animation:pu 2s infinite}
@keyframes pu{70%{box-shadow:0 0 0 9px #0000}}
.hero h1{font-size:clamp(40px,6.4vw,84px);line-height:1}.hero h1 span{color:var(--mut);display:block}
.book{position:relative;margin:26px 0 30px;width:min(420px,100%);perspective:700px}
.rings{position:absolute;top:-9px;left:14px;right:14px;display:flex;justify-content:space-between;z-index:2}.rings i{width:7px;height:20px;border:2px solid var(--fg);border-radius:6px;background:var(--bg)}
.card{background:var(--card);color:var(--fg);border-radius:14px;padding:16px 22px;font:700 clamp(24px,3.6vw,44px)/1.1 'Space Grotesk',sans-serif;letter-spacing:-.03em;box-shadow:0 14px 34px #0003,inset 0 -3px 0 var(--ln);transform-origin:50% 0;transform:rotate(-2deg)}
.card.out{animation:fo .38s ease-in forwards}.card.in{animation:fi .45s cubic-bezier(.2,.9,.3,1.2)}
@keyframes fo{to{transform:rotate(-2deg) rotateX(-95deg);opacity:0}}@keyframes fi{from{transform:rotate(-2deg) rotateX(95deg);opacity:0}}
.acts{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.tog{display:inline-flex;align-items:center;gap:12px;background:var(--fg);color:var(--bg);border:0;border-radius:99px;padding:6px 20px 6px 6px;font:600 14px 'DM Sans';cursor:pointer;text-decoration:none}
.tog b{width:44px;height:30px;border-radius:99px;background:var(--bg);position:relative;transition:.4s}.tog b:after{content:"";position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;background:var(--fg);transition:transform .45s cubic-bezier(.2,.9,.3,1.3)}
.tog:hover b:after{transform:translateX(14px)}.lnk{color:inherit;font-size:14px;text-decoration:underline;text-underline-offset:4px}
.ph{justify-self:center;width:min(380px,80vw);aspect-ratio:3/4;border-radius:999px 999px 28px 28px;overflow:hidden;background:linear-gradient(160deg,#c6ff3d,#37d0c8);animation:fl 6s ease-in-out infinite}
.ph img{width:100%;height:100%;object-fit:cover;object-position:50% 15%;display:block}@keyframes fl{50%{transform:translateY(-12px)}}
.cord{position:fixed;top:0;right:7vw;z-index:40;width:30px;height:0;touch-action:none;cursor:grab;transform-origin:50% 0;animation:sw 4s ease-in-out infinite}
.cord:before{content:"";position:absolute;left:14px;top:0;bottom:8px;width:2px;background:var(--fg)}.cord:after{content:"";position:absolute;left:7px;bottom:-8px;width:16px;height:22px;border-radius:50% 50% 60% 60%;background:linear-gradient(#e9c46a,#a8782a)}
.cord.drag{animation:none}.cord.snap{transition:height .5s cubic-bezier(.3,2.2,.5,1)}.cord{height:var(--h,min(22vh,170px))}
@keyframes sw{50%{transform:rotate(2.5deg)}}
.dark{background:#0a0a0a;color:#f2f2ee;position:relative}
.scene{min-height:100vh;padding:14vh 5vw 8vh;text-align:center;overflow:hidden;transition:transform .85s cubic-bezier(.7,0,.3,1),opacity .6s .15s;background:radial-gradient(60% 40% at 50% 85%,#2e0806,#0a0a0a 70%)}
.scene.zoom{transform:scale(6);opacity:0}
.scene h2{font-size:clamp(30px,5vw,64px);text-shadow:0 0 40px #ff3b3055;margin-bottom:6vh}
.doors{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,3vw,44px);max-width:1000px;margin:auto}
.door{aspect-ratio:3/5;border-radius:999px 999px 6px 6px;background:radial-gradient(#0b0e10,#000);border:8px solid #2b353a;padding:0;position:relative;perspective:800px;cursor:pointer;box-shadow:0 30px 50px #0008}
.leaf{position:absolute;inset:0;border-radius:inherit;transform-origin:0 50%;transition:transform .8s cubic-bezier(.2,.8,.2,1);background:repeating-linear-gradient(90deg,var(--c) 0 6px,color-mix(in srgb,var(--c),#000 22%) 6px 9px)}
.door:hover .leaf,.door:focus-visible .leaf{transform:rotateY(-42deg)}
.plate{position:absolute;left:50%;top:30%;transform:translateX(-50%);background:linear-gradient(#f1d27a,#b98a2b);color:#3a2a05;font:700 clamp(7px,1vw,11px) ui-monospace,monospace;text-transform:uppercase;padding:4px 7px;border-radius:2px;width:80%}
.knob{position:absolute;right:14%;top:58%;width:10px;height:10px;border-radius:50%;background:#e9c46a;box-shadow:0 0 8px #e9c46a}
.hint{margin-top:6vh;font-size:13px;color:#7d8286}
.det{position:fixed;inset:0;z-index:50;background:#0a0a0a;color:#f2f2ee;overflow-y:auto;opacity:0;pointer-events:none;transition:opacity .6s;padding:16vh 6vw 20vh}.det.open{opacity:1;pointer-events:auto}
.det h2{font-size:clamp(44px,9vw,120px);line-height:1}.det p{max-width:520px;color:#9aa3a8;margin:16px 0 26px}
.det li{list-style:none;display:flex;gap:10px;align-items:center;padding:5px 0;opacity:0;transform:translateX(-14px);transition:.5s}.det.open li{opacity:1;transform:none}
.det li:before{content:"✓";display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#c6ff3d;color:#111;font-size:11px}
.stack{margin-top:10vh}.pc{position:sticky;top:calc(90px + var(--i)*30px);height:min(62vh,440px);margin-bottom:10vh;border-radius:26px;background:#1b2327;border:1px solid #fff1;display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:28px;box-shadow:0 -20px 40px #0006}
.pc h3{font-size:clamp(24px,3.4vw,42px)}.pc small{color:#c6ff3d;font:11px ui-monospace,monospace;text-transform:uppercase}.pc p{margin:10px 0 0}
.pv{border-radius:18px;background:var(--g);display:grid;place-items:center;font:700 clamp(28px,5vw,64px) 'Space Grotesk';color:#fff9;transform:rotate(var(--r))}
.back{position:fixed;left:4vw;bottom:calc(24px + env(safe-area-inset-bottom,0px));z-index:60;background:#2a3338;color:#fff;border:1px solid #fff2;border-radius:99px;padding:10px 18px;font:600 13px 'DM Sans';cursor:pointer;opacity:0;pointer-events:none;transition:.4s}.back.show{opacity:1;pointer-events:auto}
.tl{height:560vh;background:radial-gradient(70% 50% at 20% 30%,#3d0b08,#0a0a0a 70%)}
.tls{position:sticky;top:0;height:100vh;display:grid;grid-template-columns:1fr 1.1fr;gap:5vw;align-items:center;padding:0 6vw}
.tls h2{font-size:clamp(26px,3.6vw,46px)}.yr{font:700 clamp(80px,17vw,230px)/1 'Space Grotesk';letter-spacing:-.05em;text-shadow:0 0 50px #ffd36644;font-variant-numeric:tabular-nums}
.rail{position:relative;padding-left:34px;border-left:1px solid #fff3;height:60vh;overflow:hidden}.dot{position:absolute;left:-6px;top:calc(var(--p)*92%);width:11px;height:11px;border-radius:50%;background:#fff;box-shadow:0 0 14px #fff}
.ent{position:absolute;left:34px;right:0;top:0;opacity:.18;transform:translateY(calc((var(--k) - var(--a))*110%));transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .6s}.ent.on{opacity:1}
.ent small{color:#8d979c;font:11px ui-monospace,monospace;text-transform:uppercase}.ent h3{font-size:clamp(20px,2.6vw,32px);margin:4px 0}.ent p{color:#9aa3a8;max-width:440px}
.cta{padding:20vh 6vw 8vh;background:linear-gradient(#0a0a0a,#1c0605)}.cta h2{font-size:clamp(38px,7vw,96px);line-height:1}.cta h2 span{color:#e0302a}.cta p{max-width:480px;color:#a89c9a;margin:18px 0 28px}
.cta .tog{background:#f2f2ee;color:#111}.cta .tog b{background:#111}.cta .tog b:after{background:#f2f2ee}
.svl{display:flex;flex-wrap:wrap;gap:10px 12px;align-items:center}.svl a{display:inline-block;white-space:nowrap;padding:12px 22px;border-radius:99px;border:1px solid #fff4;color:#f2f2ee;font:600 14px 'DM Sans',sans-serif;text-decoration:none;transition:background .3s,color .3s,border-color .3s,transform .3s}.svl a:hover{background:#bbff19;border-color:#bbff19;color:#111;transform:translateY(-2px)}:root[data-theme="light"] .cta .svl a{border-color:#0003;color:#16171a}:root[data-theme="light"] .cta .svl a:hover{background:#16171a;border-color:#16171a;color:#f4f3ef}.ft{display:flex;gap:6vw;flex-wrap:wrap;margin-top:12vh;padding-top:24px;border-top:1px solid #fff2;font-size:13px;color:#8d979c}.ft a{color:#cfd5d8;display:block;text-decoration:none;margin-top:6px}
.rv{opacity:0;transform:translateY(34px);filter:blur(8px);transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1),filter .9s;transition-delay:var(--d,0s)}.rv.in{opacity:1;transform:none;filter:none}
@media(max-width:760px){.hero,.tls{grid-template-columns:1fr}.doors{grid-template-columns:1fr 1fr}.ph{grid-row:1;width:60vw}.pc{grid-template-columns:1fr;height:auto}.pv{min-height:140px}.tls{align-content:center;gap:2vh}.yr{font-size:26vw}.rail{height:34vh}.nav nav a:nth-child(n+4){display:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition-duration:.01s!important}}
.bar{position:fixed;top:0;left:0;right:0;height:3px;z-index:70;background:linear-gradient(90deg,#ff5d8f,#ffb347,#c6ff3d,#37d0c8);transform-origin:0 50%;transform:scaleX(var(--sp,0))}
@keyframes spin{to{rotate:360deg}}@keyframes pop{from{transform:translateY(.6em) rotate(10deg);opacity:0}}@keyframes dr{to{stroke-dashoffset:0}}
.nm{position:relative;font-style:normal}.hero h1 .nm span{color:inherit;display:inline-block;animation:pop .7s cubic-bezier(.2,.9,.3,1.3) backwards;transition:transform .35s cubic-bezier(.3,2,.5,1),color .2s}.hero h1 .nm span:hover{transform:translateY(-.14em) rotate(-9deg);color:#ff5d8f}
.nm svg{position:absolute;left:0;bottom:-.1em;width:100%;height:.2em;overflow:visible;pointer-events:none}.nm path{fill:none;stroke:#ff5d8f;stroke-width:5;stroke-linecap:round;stroke-dasharray:320;stroke-dashoffset:320;animation:dr 1.1s 1.1s ease-out forwards}
.st{position:absolute;z-index:1;pointer-events:none;animation:spin 14s linear infinite;will-change:transform}.s1{top:19%;left:47%;font-size:44px;color:#ff5d8f}.s2{bottom:12%;left:4%;width:54px;height:54px;border-radius:50%;background:#c6ff3d;animation-duration:30s}.s3{top:30%;right:2.5%;width:70px;color:#37d0c8}.s4{bottom:8%;left:46%;width:64px;height:32px;border-radius:64px 64px 0 0;background:#ffb347;animation-duration:20s}
.badge{position:absolute;width:130px;right:5vw;bottom:8%;z-index:3;color:var(--fg);animation:spin 14s linear infinite}
.door{background:radial-gradient(ellipse at 50% 75%,color-mix(in srgb,var(--c),#fff 25%),color-mix(in srgb,var(--c),#000 70%) 60%,#000);transition:box-shadow .6s}.door:hover{box-shadow:0 0 70px color-mix(in srgb,var(--c),transparent 45%),0 30px 50px #0008}
.tog{transition:transform .3s cubic-bezier(.2,.8,.2,1)}
@media(max-width:760px){.s3,.s4{display:none}.badge{width:90px;bottom:3%}}

.hero:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(520px 420px at 88% 0,#ffc94a26,transparent 70%)}
.hero{grid-template-columns:1.25fr 1fr}
.hero h1{font-size:clamp(24px,3vw,42px);line-height:1.05}.hero h1 span{margin-top:.25em}
.hi{display:block;font:500 clamp(18px,2vw,26px) 'DM Sans',sans-serif;letter-spacing:0;color:var(--mut);margin-bottom:4px}
.nm{display:block;font-size:clamp(50px,9.2vw,132px);line-height:.95;white-space:nowrap;padding-bottom:.08em}
.ph{position:relative;border-radius:50%;aspect-ratio:1;width:min(400px,78vw);background:none;overflow:visible}
.ph:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#c6ff3d,#37d0c8,#ff5d8f,#ffb347,#c6ff3d);animation:spin 7s linear infinite}
.ph img{position:absolute;inset:10px;width:calc(100% - 20px);height:calc(100% - 20px);border-radius:50%;object-fit:cover;object-position:50% 40%;filter:brightness(.4) saturate(.5);transition:filter 1s}
:root[data-theme="light"] .ph img{filter:none}
.s2{top:64%;bottom:auto;left:54%;width:32px;height:32px}.s4{display:none}
.cord:after{left:3px;width:24px;height:30px;bottom:-26px;border-radius:50% 50% 46% 46%;background:#4a4f52;transition:background .6s,box-shadow .6s}
:root[data-theme="light"] .cord:after{background:radial-gradient(#fff8d6,#ffd45a);box-shadow:0 0 50px 14px #ffc94acc}
.pull{position:fixed;z-index:40;right:calc(7vw + 46px);top:calc(min(22vh,170px) - 4px);font:600 12px 'DM Sans',sans-serif;padding:6px 12px;border:1px solid var(--ln);border-radius:99px;background:var(--bg);animation:bob 1.6s ease-in-out infinite;pointer-events:none}
@keyframes bob{50%{transform:translateX(-7px)}}
@media(max-width:760px){.hero{grid-template-columns:1fr}.nm{font-size:17vw}.pull{display:none}}
.hero2{min-height:max(100vh,760px);display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:40px;padding-top:70px;width:min(1180px,92vw);margin:auto}
.eb{font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--mut)}
.hero2 h1{font-size:clamp(58px,8vw,108px);line-height:.88;letter-spacing:-.065em;margin:24px 0}.hero2 h1 em{font-style:normal;color:#08a9c0}
.lead{max-width:610px;font-size:18px;line-height:1.65;color:color-mix(in srgb,var(--fg),transparent 35%)}
.btn{display:inline-flex;border-radius:999px;padding:15px 22px;font-weight:700;background:var(--fg);color:var(--bg);text-decoration:none;transition:transform .3s}.btn:hover{transform:translateY(-3px)}
.tl2{font-weight:700;font-size:14px;color:inherit;text-decoration:none}.tl2:hover{text-decoration:underline}
.hero-art{height:600px;position:relative}
.orb{position:absolute;width:510px;height:510px;right:5%;top:7%;border-radius:50%;background:linear-gradient(145deg,#14c4d8,#b9ff45);animation:orb 9s ease-in-out infinite}@keyframes orb{50%{transform:scale(1.04)}}
.portrait{position:absolute;right:11%;top:11%;width:430px;height:530px;overflow:hidden;border-radius:220px 220px 24px 24px;background:#202020;box-shadow:18px 18px 0 #0001}.portrait img{width:100%;height:100%;object-fit:cover;display:block}
.sticker{position:absolute;left:4%;bottom:9%;background:var(--fg);color:var(--bg);padding:18px 20px;font:700 22px/1 'Space Grotesk',sans-serif;transform:rotate(-8deg);box-shadow:8px 8px 0 #b9ff45;animation:wob 5s ease-in-out infinite}@keyframes wob{50%{transform:rotate(-4deg) translateY(-6px)}}
@media(max-width:900px){.hero2{grid-template-columns:1fr;gap:0}.hero-art{height:470px}.orb{width:350px;height:350px;right:0}.portrait{width:300px;height:390px;right:8%}.hero2 h1{font-size:64px}.pull{display:none}}
.doors{align-items:end;max-width:1040px}
.door{aspect-ratio:4/5;border-radius:20px;border:0;padding:16px;perspective:none;color:#fff;text-align:left;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c),#000 50%));box-shadow:0 24px 40px #0007;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s;transition-delay:0s}
.door:nth-child(even){aspect-ratio:1}
.door.in{animation:rise .8s var(--d) cubic-bezier(.2,.8,.2,1) backwards}@keyframes rise{from{opacity:0;transform:translateY(40px) rotate(3deg)}}
.door:before{content:"";position:absolute;inset:-20%;background:repeating-linear-gradient(90deg,#fff2 0 5px,transparent 5px 14px);transform:translateY(55%);transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.door:hover,.door:focus-visible{transform:translateY(-10px) rotate(-1.5deg);box-shadow:0 0 60px color-mix(in srgb,var(--c),transparent 45%),0 30px 50px #0008}.door:hover:before,.door:focus-visible:before{transform:translateY(-8%)}
.door .top{position:relative;display:flex;justify-content:space-between;align-items:center}
.no{font:700 13px ui-monospace,monospace;opacity:.85}.ar{font-style:normal;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#fff;color:#111;transition:transform .4s}.door:hover .ar{transform:rotate(45deg) scale(1.1)}
.tt{position:relative;font:700 clamp(18px,2.4vw,30px)/1.05 'Space Grotesk',sans-serif;letter-spacing:-.03em}
.pull{transition:opacity .4s}:root[data-theme="light"] .dark{background:var(--bg);color:var(--fg)}
:root[data-theme="light"] .scene{background:radial-gradient(60% 40% at 50% 85%,#e3e9dc,var(--bg) 70%)}:root[data-theme="light"] .scene h2{text-shadow:none}
:root[data-theme="light"] .hint,:root[data-theme="light"] .ent small,:root[data-theme="light"] .cta h2 span{color:#8a867d}
:root[data-theme="light"] .door{box-shadow:0 20px 36px #0003}:root[data-theme="light"] .door:hover,:root[data-theme="light"] .door:focus-visible{box-shadow:0 0 50px color-mix(in srgb,var(--c),transparent 55%),0 24px 40px #0003}
:root[data-theme="light"] .det{background:var(--bg);color:var(--fg)}:root[data-theme="light"] .det p,:root[data-theme="light"] .pc p,:root[data-theme="light"] .ent p,:root[data-theme="light"] .cta p{color:#5d5a54!important}
:root[data-theme="light"] .pc{background:#fff;border-color:#0001;box-shadow:0 -20px 40px #0001}:root[data-theme="light"] .pc small{color:#07808f}
:root[data-theme="light"] .back{background:#16171a;border-color:#0003}
:root[data-theme="light"] .tl{background:radial-gradient(70% 50% at 20% 30%,#f6ecc4,var(--bg) 70%)}:root[data-theme="light"] .yr{text-shadow:0 0 50px #ffc94a66}
:root[data-theme="light"] .rail{border-left-color:#0002}:root[data-theme="light"] .dot{background:#16171a;box-shadow:0 0 14px #16171a55}
:root[data-theme="light"] .cta{background:linear-gradient(var(--bg),#e8e3d6)}
:root[data-theme="light"] .cta .tog{background:#16171a;color:#f4f3ef}:root[data-theme="light"] .cta .tog b{background:#f4f3ef}:root[data-theme="light"] .cta .tog b:after{background:#16171a}
:root[data-theme="light"] .ft{border-top-color:#0002;color:#6d6a63}:root[data-theme="light"] .ft a{color:#16171a}
.dark,.scene,.det,.tl,.cta{transition:background .01s}

/* v2: clean circular portrait centred in the orb */
.orb{width:500px;height:500px;right:4%;top:50%;margin-top:-250px}
.portrait{width:410px;height:410px;border-radius:50%;right:calc(4% + 45px);top:50%;margin-top:-205px;border:10px solid var(--bg);box-shadow:0 24px 50px #0003;background:none}
.portrait img{object-position:50% 50%}
.sticker{left:6%;bottom:12%}
@media(max-width:900px){.orb{width:340px;height:340px;right:50%;margin-right:-170px;margin-top:-170px}.portrait{width:280px;height:280px;right:50%;margin-right:-140px;margin-top:-140px}.sticker{left:4%;bottom:6%;font-size:18px}}
/* v2: rectangular, scalable work tiles (add as many as needed) */
.doors{display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;--g:clamp(12px,2vw,26px);gap:var(--g);max-width:1100px}
.door,.door:nth-child(even){flex:0 0 calc((100% - 3*var(--g))/4);aspect-ratio:4/3;border-radius:14px}
@media(max-width:900px){.door,.door:nth-child(even){flex-basis:calc((100% - 2*var(--g))/3)}}
@media(max-width:620px){.door,.door:nth-child(even){flex-basis:calc((100% - var(--g))/2)}}
.tt{font-size:clamp(15px,1.9vw,24px)}
/* v2: works inside each craft = rectangular grid, grows with uploads */
.stack{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:22px;margin-top:8vh}
.wk{border-radius:14px;overflow:hidden;background:#1b2327;border:1px solid #fff1;display:flex;flex-direction:column;text-decoration:none;color:inherit}
.wk .pv{aspect-ratio:16/10;border-radius:0;transform:none;font-size:clamp(22px,3vw,34px)}
.wk .pv img{width:100%;height:100%;object-fit:cover;display:block}
.wk .inf{padding:14px 16px 16px}.wk small{color:#c6ff3d;font:11px ui-monospace,monospace;text-transform:uppercase}.wk h3{font-size:18px;margin-top:4px}.wk p{margin:6px 0 0;color:#9aa3a8;font-size:14px}
:root[data-theme="light"] .wk{background:#fff;border-color:#0001}:root[data-theme="light"] .wk small{color:#07808f}:root[data-theme="light"] .wk p{color:#5d5a54}

.adm{background:#c6ff3d;color:#111;border-color:transparent;font-weight:700}
.wk .ctl{display:flex;gap:8px;margin-top:12px}.wk .ctl button{font:600 12px 'DM Sans';padding:6px 12px;border-radius:99px;border:1px solid #fff3;background:none;color:inherit;cursor:pointer}
:root[data-theme="light"] .wk .ctl button{border-color:#0003}
.wk.add{min-height:200px;border:2px dashed #fff4;background:none;color:inherit;font:700 16px 'DM Sans';cursor:pointer;align-items:center;justify-content:center}
.mdl{position:fixed;inset:0;z-index:80;background:#000a;display:grid;place-items:center;padding:16px}
.fm{background:var(--card);color:var(--fg);border-radius:16px;padding:22px;width:min(440px,100%);max-height:90vh;overflow:auto;display:grid;gap:12px}
.fm label{font-size:12px;display:grid;gap:4px}.fm input{font:inherit;padding:9px 10px;border-radius:8px;border:1px solid var(--ln);background:var(--bg);color:var(--fg)}
.fm .row{display:flex;gap:10px}.fm button{font:600 14px 'DM Sans';padding:10px 18px;border-radius:99px;border:1px solid var(--ln);background:none;color:inherit;cursor:pointer}.fm .pri{background:var(--fg);color:var(--bg)}.fm .msg{font-size:13px;color:var(--mut);min-height:1em}

html:not(.own) body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
html:not(.own) img,html:not(.own) svg,html:not(.own) canvas,html:not(.own) video{-webkit-user-drag:none;user-drag:none;pointer-events:none}
html:not(.own) input,html:not(.own) textarea{-webkit-user-select:text;user-select:text}
#shd{position:fixed;inset:0;z-index:99999;display:none;background:#000c;-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}
html.shield:not(.own) #shd{display:block}
@media print{html:not(.own) body{display:none!important}html:not(.own)::before{content:"Printing is disabled. © Abhilash Narayan";display:block;font:20px Arial;padding:40px}}
.fm textarea{font:inherit;padding:10px;border-radius:8px;border:1px solid var(--ln);background:transparent;color:inherit;min-height:90px;resize:vertical}.fm input[type=color]{height:38px;padding:2px}.drow button{flex:none}
.dsh{position:fixed;inset:0;z-index:75;background:var(--bg);color:var(--fg);overflow:auto;padding:5vh 5vw;display:flex;flex-direction:column;gap:14px}
.dsh button{font:600 13px 'DM Sans';padding:8px 16px;border-radius:99px;border:1px solid var(--ln);background:none;color:inherit;cursor:pointer}.dsh .pri{background:var(--fg);color:var(--bg);align-self:flex-start}
.dt{display:flex;gap:10px;align-items:center}.dt h2{font-size:clamp(22px,3vw,34px);margin-right:auto}
.tabs{display:flex;gap:8px;flex-wrap:wrap}.tabs .on{background:var(--fg);color:var(--bg)}
.drow{display:flex;gap:12px;align-items:center;background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:10px}
.drow .th{width:96px;aspect-ratio:16/10;border-radius:8px;background:var(--ln);overflow:hidden;flex:none}.drow .th img{width:100%;height:100%;object-fit:cover;display:block}
.drow .tx{flex:1;display:grid;min-width:0}.drow .tx b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drow small{color:var(--mut)}
.portrait{background:linear-gradient(145deg,#14c4d8,#b9ff45)}.portrait img{object-position:50% 20%}

/* ---- Cursor-tracking hero (16:9 video stage) ---- */
.gg-hero{--red:#b1100b;--ref-size:4.6vw;background:var(--red);color:#fff;position:relative}
.gg-stage{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:var(--red)}
.gg-media{position:absolute;inset:0;background:var(--red)}.gg-media img,.gg-media canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.gg-copy{position:absolute;left:4vw;bottom:5%;z-index:2}
.gg-eb{display:flex;align-items:center;gap:8px;font-size:clamp(11px,.9vw,14px);font-weight:700;margin-bottom:1.2vw}
.gg-eb i{width:7px;height:7px;border-radius:50%;background:#2fd06a;animation:pu 2s infinite}
/* name = reference headline size x 1.25 (25% bigger) */
.gg-name{position:absolute;left:4vw;right:4vw;top:50%;transform:translateY(-50%);margin:0;z-index:3;display:flex;flex-direction:column;gap:.6vw;font-family:'Alfa Slab One','Rockwell Extra Bold','Rockwell','Roboto Slab',Georgia,serif;font-weight:400;font-synthesis:none;text-transform:uppercase;line-height:.83;letter-spacing:-.005em;color:#f4ffd2;white-space:nowrap}
.gg-name span{display:block;width:max-content;line-height:.83}
.gg-fn{font-size:15vw}.gg-ln{font-size:17vw}
/* hide until the font is fitted, so there is no size jump on load */
.gg-hero:not(.gg-ready) .gg-name{visibility:hidden}
/* once the red background is keyed out of the frames, the name sits BEHIND the person */
.gg-keyed .gg-media{background:transparent;z-index:2}.gg-keyed .gg-media img{display:none}
.gg-keyed .gg-name{z-index:1}
.gg-keyed .gg-copy,.gg-keyed .gg-side{z-index:3}
.gg-side{position:absolute;left:4vw;right:4vw;bottom:5%;z-index:3;display:flex;justify-content:space-between;align-items:flex-end;gap:3vw;font-size:clamp(13px,1.1vw,17px);line-height:1.45}
.gg-side .gg-eb{margin-bottom:.8vw}
.gg-side .gg-pr{margin:0}.gg-side .gg-pr span{display:block;white-space:nowrap}
.gg-side .btn{flex:none}
/* dark fade at the bottom so the text sits on a clean background (no jacket edge showing through) */
.gg-stage:after{content:"";position:absolute;left:0;right:0;bottom:0;height:27%;z-index:2;pointer-events:none;background:linear-gradient(to bottom,rgba(10,10,10,0) 0%,rgba(10,10,10,.82) 38%,#0a0a0a 64%)}

.gg-side .btn{background:#fff;color:#16171a}
@media(max-width:760px){
  /* portrait hero: big cut-out person, name behind him, text on a dark panel underneath */
  .gg-hero{--ref-size:11vw;padding-top:0;background:#0a0a0a}
  .gg-stage{aspect-ratio:auto;overflow:visible;background:linear-gradient(var(--red),var(--red)) top/100% 134.3vw no-repeat}
  .gg-media{position:relative;inset:auto;aspect-ratio:7/9.4;overflow:hidden;background:var(--red)}
  .gg-media img,.gg-media canvas{inset:auto;left:50%;bottom:0;top:auto;width:171vw;height:96.2vw;transform:translateX(-50%)}
  .gg-media:after{content:"";position:absolute;left:0;right:0;bottom:0;height:34%;z-index:3;pointer-events:none;background:linear-gradient(to bottom,rgba(10,10,10,0) 0%,rgba(10,10,10,.85) 55%,#0a0a0a 78%)}
  .gg-name{position:absolute;left:4vw;right:4vw;top:19.5vw;transform:none;margin:0;gap:2.2vw}
  .gg-stage:after{display:none}
  .gg-side{position:relative;left:auto;right:auto;bottom:auto;display:block;margin:-3vw 4vw 0;padding-bottom:28px;z-index:4}
  .gg-side .gg-eb{margin-bottom:3vw}.gg-side .gg-pr{margin-bottom:5vw;font-size:min(3.6vw,17px);line-height:1.45;text-wrap:balance}
  .gg-side .btn{display:flex;width:max-content;margin-left:auto;padding:13px 20px;font-size:14px}
  .gg-side .gg-pr span{display:inline;white-space:normal}
  .nav{gap:8px}.nav nav{gap:13px}.nav a{font-size:12.5px}
}
.nav.on-hero{color:#fff}.nav.on-hero .pill{border-color:#fff6}.nav,.nav .pill{transition:color .3s,border-color .3s}

/* ---- premium animation layer ---- */
.pre{position:fixed;inset:0;z-index:200;background:#0a0a0a;color:#f2f2ee;display:grid;place-items:center;transition:transform 1s cubic-bezier(.76,0,.24,1)}.pre.out{transform:translateY(-101%)}
.pre div{display:grid;gap:18px;justify-items:center;overflow:hidden}.pre span{font:700 clamp(64px,14vw,150px)/1 'Space Grotesk',sans-serif;letter-spacing:-.05em;animation:pin .9s cubic-bezier(.2,.8,.2,1) backwards}
.pre i{display:block;width:min(240px,50vw);height:2px;background:#fff3;overflow:hidden}.pre i:after{content:"";display:block;height:100%;background:linear-gradient(90deg,#ff5d8f,#ffb347,#c6ff3d,#37d0c8);transform-origin:0 50%;animation:pbar 1.25s cubic-bezier(.6,0,.2,1) forwards}
@keyframes pin{from{transform:translateY(100%)}}@keyframes pbar{from{transform:scaleX(0)}}
.nav{animation:navin .9s 1.2s backwards cubic-bezier(.2,.8,.2,1)}@keyframes navin{from{transform:translateY(-100%);opacity:0}}
.cur,.cdot{display:none}
@media(hover:hover) and (pointer:fine){.cur,.cdot{display:block;position:fixed;left:0;top:0;pointer-events:none;z-index:150;opacity:0;mix-blend-mode:difference}.cur.on,.cdot.on{opacity:1}
.cur{width:38px;height:38px;margin:-19px;border:1.5px solid #fff;border-radius:50%;transition:width .35s cubic-bezier(.2,.8,.2,1),height .35s cubic-bezier(.2,.8,.2,1),margin .35s cubic-bezier(.2,.8,.2,1),background .3s,opacity .3s}.cur.big{width:80px;height:80px;margin:-40px;background:#fff}.cdot{width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff}}
.sp .w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.14em;margin-bottom:-.14em}
.sp .w>span{display:inline-block;transform:translateY(112%) rotate(5deg);transform-origin:0 100%;transition:transform 1.05s calc(var(--k)*.07s) cubic-bezier(.2,.8,.2,1)}.sp.in .w>span{transform:none}
.sp.rv{opacity:1;filter:none;transform:none;transition:none}
.cta h2 .w,.cta h2 .w>span{color:inherit}.cta h2>span{animation:glw 3s ease-in-out infinite alternate}@keyframes glw{from{text-shadow:0 0 0 #e0302a00}to{text-shadow:0 0 38px #e0302a77}}
.door:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .35s;background:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),#fff4,transparent 62%)}.door:hover:after{opacity:1}
.wk{transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s}.wk:hover{transform:translateY(-8px);box-shadow:0 26px 44px #0005}.wk .pv img{transition:transform .9s cubic-bezier(.2,.8,.2,1)}.wk:hover .pv img{transform:scale(1.07)}
.det.open h2{animation:rise2 .9s .35s backwards cubic-bezier(.2,.8,.2,1)}.det.open .wk{animation:rise2 .9s .6s backwards cubic-bezier(.2,.8,.2,1)}.det.open .wk:nth-child(2){animation-delay:.7s}.det.open .wk:nth-child(3){animation-delay:.8s}.det.open .wk:nth-child(4){animation-delay:.9s}.det.open .wk:nth-child(n+5){animation-delay:1s}
@keyframes rise2{from{opacity:0;transform:translateY(46px)}}
.nav nav a{position:relative}.nav nav a:after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:100% 50%;transition:transform .45s cubic-bezier(.2,.8,.2,1)}.nav nav a:hover:after{transform:scaleX(1);transform-origin:0 50%}
.tog,.btn{position:relative;overflow:hidden}.tog:before{content:"";position:absolute;top:0;bottom:0;width:55%;left:-80%;background:linear-gradient(100deg,transparent,#fff6,transparent);transform:skewX(-20deg);transition:left .8s cubic-bezier(.2,.8,.2,1)}.tog:hover:before{left:135%}
.ft a{transition:transform .35s cubic-bezier(.2,.8,.2,1),color .3s}.ft a:hover{transform:translateX(7px);color:#ff5d8f}
.ent{transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .6s,filter .6s}.ent:not(.on){filter:blur(3px)}
@media(prefers-reduced-motion:reduce){.pre{display:none}.sp .w>span{transform:none}}

/* experience: shorter, equal-time, smoother */
.tl{height:calc(100vh + 5*45vh)}
.tls{contain:layout paint}
.rail{height:64vh}
.ent{transition:transform .55s cubic-bezier(.22,.8,.2,1),opacity .4s;filter:none!important;will-change:transform,opacity}
.ent .co{display:inline-block;margin:2px 0 12px;padding:5px 14px;border-radius:99px;background:#c6ff3d;color:#111;font:700 clamp(14px,1.5vw,18px) 'Space Grotesk',sans-serif;letter-spacing:-.01em}
.ent .pts{text-transform:none;letter-spacing:normal;font-weight:400;list-style:none;padding:0;display:grid;gap:8px;max-width:480px}
.ent .pts li{position:relative;padding-left:18px;color:#9aa3a8;font-size:clamp(14px,1.15vw,16px);line-height:1.5}
.ent .pts li:before{content:"";position:absolute;left:0;top:.6em;width:7px;height:7px;border-radius:50%;background:#c6ff3d}
:root[data-theme="light"] .ent .pts li{color:#5d5a54}
:root[data-theme="light"] .ent .co{background:#16171a;color:#fff}
:root[data-theme="light"] .ent .pts li:before{background:#16171a}
@media(max-width:760px){.rail{height:50vh}.ent h3{font-size:20px}.ent .pts li{font-size:13.5px}}


.stars{color:#c6ff3d;letter-spacing:3px;font-size:14px;white-space:nowrap}
.rc{position:relative;overflow:hidden;margin:0;border-radius:18px;padding:20px 20px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;color:#fff;background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c),#000 55%));box-shadow:0 14px 26px #0006;transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s}
.rc:before{content:"\201C";position:absolute;right:12px;top:-14px;font:700 100px/1 'Space Grotesk',sans-serif;color:#fff2;pointer-events:none}
.rc:hover{transform:translateY(-6px);box-shadow:0 0 40px color-mix(in srgb,var(--c),transparent 50%),0 20px 34px #0007}
.rc .stars{color:#fff;display:block;margin-bottom:8px}
.rc q{display:block;quotes:none;font:500 14.5px/1.5 'DM Sans',sans-serif;position:relative;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.who{display:flex;gap:10px;align-items:center}
.av{width:36px;height:36px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font:700 13px 'Space Grotesk',sans-serif;flex:none}
.who b{display:block;font:700 14px 'Space Grotesk',sans-serif;letter-spacing:-.01em}.who small{font:10.5px ui-monospace,monospace;text-transform:uppercase;opacity:.8}

/* smooth hand-off: Work -> My story */
.scene{position:relative}
.scene:after{content:"";position:absolute;left:0;right:0;bottom:0;height:34vh;pointer-events:none;background:linear-gradient(to bottom,transparent,var(--bg))}
.tl{position:relative}
.tl:before{content:"";position:absolute;left:0;right:0;top:0;height:30vh;pointer-events:none;z-index:1;background:linear-gradient(to bottom,var(--bg),transparent)}
.tls{opacity:var(--ti,1);transform:translate3d(0,calc((1 - var(--ti,1))*48px),0);will-change:opacity,transform}

/* who i am + services */
.abt{padding:16vh 6vw 14vh;background:radial-gradient(60% 50% at 15% 30%,#2e0806,#0a0a0a 72%);position:relative}
.abt .in{display:grid;grid-template-columns:1fr 1fr;gap:clamp(36px,7vw,110px);align-items:start;max-width:1180px;margin:auto;will-change:opacity,transform}
.abt .col{min-width:0}
.abt h2{font-size:clamp(38px,5.2vw,72px);line-height:1;margin-bottom:clamp(24px,4vh,40px)}
.abt .lead2{max-width:520px;font-size:clamp(16px,1.3vw,18px);line-height:1.75;color:#a9b1b5}
.abt .lead2 b{color:#f2f2ee;font-weight:700}
.abt .meta{display:flex;align-items:baseline;gap:16px;margin-top:clamp(28px,5vh,48px);padding-top:22px;border-top:1px solid #fff2;max-width:520px}
.abt .meta b{font:700 clamp(40px,4.4vw,60px)/1 'Space Grotesk',sans-serif;letter-spacing:-.05em;color:#c6ff3d}
.abt .meta small{font:11px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;color:#8d979c}
.svc{list-style:none;padding:0;border-bottom:1px solid #fff2}
.svc li{display:grid;grid-template-columns:48px 1fr auto;align-items:center;padding:clamp(14px,2.2vh,20px) 0;border-top:1px solid #fff2;font:500 clamp(18px,1.9vw,24px) 'Space Grotesk',sans-serif;letter-spacing:-.02em;transition:padding .5s cubic-bezier(.2,.8,.2,1),color .3s}
.svc .n{font:11px ui-monospace,monospace;letter-spacing:.1em;color:#8d979c;transition:color .3s}
.svc i{font-style:normal;font-size:16px;opacity:0;transform:translate(-8px,8px);transition:opacity .35s,transform .5s cubic-bezier(.2,.8,.2,1)}
.svc li:hover{padding-left:12px}.svc li:hover .n{color:#c6ff3d}.svc li:hover i{opacity:1;transform:none}
.abt .sep{position:absolute;left:50%;bottom:0;width:min(1180px,88vw);height:1px;margin-left:calc(min(1180px,88vw)/-2);background:linear-gradient(90deg,transparent,#fff3 20%,#fff3 80%,transparent);transform-origin:50% 50%}
.abt .sep.rv{transform:scaleX(.15);filter:none;transition:opacity 1.2s,transform 1.4s cubic-bezier(.2,.8,.2,1)}.abt .sep.rv.in{transform:none}
:root[data-theme="light"] .abt{background:radial-gradient(60% 50% at 15% 30%,#f6ecc4,var(--bg) 72%)}
:root[data-theme="light"] .abt .lead2{color:#5d5a54}:root[data-theme="light"] .abt .lead2 b{color:var(--fg)}
:root[data-theme="light"] .abt .meta,:root[data-theme="light"] .svc,:root[data-theme="light"] .svc li{border-color:var(--ln)}
:root[data-theme="light"] .abt .meta b{color:var(--fg)}:root[data-theme="light"] .abt .meta small,:root[data-theme="light"] .svc .n{color:#8a867d}
:root[data-theme="light"] .svc li:hover .n{color:var(--fg)}
:root[data-theme="light"] .abt .sep{background:linear-gradient(90deg,transparent,#0003 20%,#0003 80%,transparent)}
@media(max-width:820px){.abt .in{grid-template-columns:1fr;gap:9vh}.abt{padding-top:12vh}.svc li{grid-template-columns:40px 1fr auto}}
/* reviews */
.rvw{padding:14vh 0 12vh;background:radial-gradient(60% 45% at 80% 20%,#2e0806,#0a0a0a 70%);position:relative;overflow:hidden}
.rvw .hd{padding:0 6vw}
.rvw h2{font-size:clamp(34px,5.6vw,72px);line-height:1;max-width:760px}.rvw h2 span{color:var(--mut);display:block}
.rvw .sum{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:24px 0 5vh;font-size:14px;color:#9aa3a8}
.rvw .sum .pill{color:#f2f2ee;border-color:#fff3}
.mq{overflow-x:auto;overflow-y:hidden;padding:16px 0;scrollbar-width:none;-ms-overflow-style:none;cursor:grab;overscroll-behavior-x:contain;-webkit-mask:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.mq::-webkit-scrollbar{display:none}.mq.drag{cursor:grabbing;user-select:none}
.mt{display:flex;gap:18px;width:max-content;padding:0 6vw}
.mt .rc{width:300px;flex:none}
.fb{margin-left:auto;display:inline-flex;align-items:center;border:1px solid #fff4;border-radius:99px;padding:0 24px;height:52px;color:#f2f2ee;font:600 14px 'DM Sans',sans-serif;text-decoration:none;transition:background .3s,color .3s,transform .3s}
.fb:hover{background:#f2f2ee;color:#111;transform:translateY(-2px)}
.rvw .acts{margin-top:5vh;padding:0 6vw;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.allr{display:inline-flex;align-items:center;gap:14px;background:#f2f2ee;color:#111;border-radius:99px;padding:6px 6px 6px 22px;font:600 14px 'DM Sans',sans-serif;text-decoration:none}
.allr i{font-style:normal;width:40px;height:40px;border-radius:50%;background:#111;color:#f2f2ee;display:grid;place-items:center;font-size:18px;transition:transform .45s cubic-bezier(.2,.9,.3,1.3)}
.allr:hover i{transform:translateX(5px)}
:root[data-theme="light"] .rvw{background:radial-gradient(60% 45% at 80% 20%,#f6ecc4,var(--bg) 70%)}
:root[data-theme="light"] .rvw .sum{color:#5d5a54}:root[data-theme="light"] .rvw .sum .pill{color:var(--fg);border-color:var(--ln)}
:root[data-theme="light"] .rvw .stars{color:#16171a}:root[data-theme="light"] .rc .stars{color:#fff}
:root[data-theme="light"] .fb{border-color:var(--ln);color:var(--fg)}:root[data-theme="light"] .fb:hover{background:var(--fg);color:var(--bg)}
:root[data-theme="light"] .allr{background:var(--fg);color:var(--bg)}:root[data-theme="light"] .allr i{background:var(--bg);color:var(--fg)}
@media(max-width:760px){.mt .rc{width:260px}}


/* page transition curtain */
.pt{position:fixed;inset:0;z-index:300;background:#0a0a0a;transform:translateY(101%);transition:transform .6s cubic-bezier(.76,0,.24,1);pointer-events:none;display:grid;place-items:center}
.pt span{font:700 clamp(56px,12vw,130px)/1 'Space Grotesk',sans-serif;letter-spacing:-.05em;color:#f2f2ee}
.pt i{position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,#ff5d8f,#ffb347,#c6ff3d,#37d0c8)}
html.cover .pt{transform:none;transition:none}html.cover .pre{display:none}

/* about image section */
.abt.abi,:root[data-theme="light"] .abt.abi{padding:0;background:#0a0a0a;color:#f2f2ee;overflow:hidden}
.abt.abi .in{display:block;max-width:none;margin:0;position:relative}
.abt.abi img{display:block;width:100%;height:auto;user-select:none;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 16%,#000 80%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 16%,#000 80%,transparent 100%)}
@media(max-width:820px){.abt.abi .in{min-height:0}}

.abt.abi .in{container-type:inline-size}
.abt.abi img.abcut{position:absolute;left:52.083%;top:11.111%;width:46.875%;height:auto;z-index:2;pointer-events:none;-webkit-mask-image:none;mask-image:none}
.svorb{position:absolute;inset:0;pointer-events:none;font-family:'Space Grotesk',sans-serif}
.svorb span{position:absolute;left:0;top:0;display:block;width:max(26px,3.5cqw);height:max(26px,3.5cqw);will-change:transform,opacity}.svorb span svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 .5cqw 1cqw rgba(0,0,0,.55))}
.aiq{opacity:0;animation:aiq 10s infinite}.aiq:nth-child(2){animation-delay:2s}.aiq:nth-child(3){animation-delay:4s}.aiq:nth-child(4){animation-delay:6s}.aiq:nth-child(5){animation-delay:8s}
@keyframes aiq{0%{opacity:0}3%,20%{opacity:1}24%,100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.aiq{animation:none}.aiq:first-child{opacity:1}}
#work .scene{min-height:0;padding:12vh 5vw 2vh}#work .scene:after{display:none}
#reviews.rvw{margin-top:-10vh;padding:6vh 0 5vh}.cta{padding:9vh 6vw 8vh}

/* ---- Work -> My story seam ---- */
#work::after{content:"";position:absolute;inset:0;background:#0a0a0a;opacity:var(--wo,0);pointer-events:none;z-index:2}
:root:not([data-theme="light"]) #work .scene{background:linear-gradient(to bottom,transparent 70%,#0a0a0a),radial-gradient(60% 40% at 50% 85%,#2e0806,#0a0a0a 70%)}
.abt.abi::before{content:"";position:absolute;left:0;right:0;top:0;height:22vh;z-index:1;pointer-events:none;background:linear-gradient(to bottom,var(--bg),transparent)}

/* ---- My story (timeline) -> Reviews seam ---- */
.tls{opacity:calc(var(--ti,1)*var(--to,1));transform:translate3d(0,calc((1 - var(--ti,1))*48px),0) scale(calc(.96 + .04*var(--to,1)))}
#reviews.rvw{background:linear-gradient(to bottom,#0a0a0a,transparent 26vh),radial-gradient(60% 45% at 80% 20%,#2e0806,#0a0a0a 70%)}
:root[data-theme="light"] #reviews.rvw{background:linear-gradient(to bottom,var(--bg),transparent 26vh),radial-gradient(60% 45% at 80% 20%,#f6ecc4,var(--bg) 70%)}

/* ---- About: real text, sized like the rest of the site ---- */
.abt.abi .abw{position:relative}
.abt.abi .abtx{position:absolute;left:4cqw;top:18%;width:40cqw;z-index:3}
.abt.abi .abtx h2{font-size:clamp(40px,5.6cqw,100px);line-height:1;margin:0 0 clamp(18px,2.6cqw,42px);color:#f2f2ee}
.abt.abi .abtx p{font-size:clamp(16px,1.25cqw,23px);line-height:1.65;color:#e9e9e4;max-width:none}
.abt.abi .abtx p b{color:#c6ff3d;font-weight:700}
@media(max-width:1100px){
 .abt.abi .abtx{position:relative;left:auto;top:auto;width:auto;max-width:720px;padding:0 6vw 12vh;margin-top:-6vw}
 .abt.abi .abtx h2{font-size:clamp(38px,8vw,72px)}
 .abt.abi .abtx p{font-size:clamp(16px,2.4vw,20px)}
}
@media(max-width:820px){.abt.abi .abtx{margin-top:-4vw}.abt.abi .abtx h2{font-size:clamp(38px,11.5vw,64px)}.abt.abi .abtx p{font-size:clamp(16px,4.1vw,19px)}}



/* ---- About: premium "elsewhere" links (no backgrounds) ---- */
.abt.abi .abl{margin-top:clamp(26px,3cqw,48px)}
.abt.abi .abl>small{display:block;font:600 clamp(10px,.8cqw,12px) ui-monospace,monospace;letter-spacing:.28em;text-transform:uppercase;color:#8d8683;margin-bottom:clamp(12px,1.2cqw,18px)}
.abt.abi .abl ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:clamp(14px,1.8cqw,30px)}
.abt.abi .abl a{position:relative;display:grid;grid-template-columns:1fr auto;grid-template-areas:"n a" "t t" "d d";align-items:baseline;row-gap:4px;padding:14px 0 6px;color:#f2f2ee;text-decoration:none;-webkit-tap-highlight-color:transparent}
.abt.abi .abl a:before,.abt.abi .abl a:after{content:"";position:absolute;left:0;right:0;top:0;height:1px}
.abt.abi .abl a:before{background:#ffffff2e}
.abt.abi .abl a:after{background:linear-gradient(90deg,#c6ff3d,#37d0c8);transform:scaleX(0);transform-origin:0 50%;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.abt.abi .abl .aln{grid-area:n;font:500 clamp(10px,.8cqw,12px) ui-monospace,monospace;letter-spacing:.14em;color:#c6ff3d;display:flex;align-items:center;gap:8px}
.abt.abi .abl .aln svg{width:15px;height:15px;opacity:.85}
.abt.abi .abl .alar{grid-area:a;font-size:clamp(14px,1.1cqw,18px);color:#8d8683;transition:transform .45s cubic-bezier(.2,.8,.2,1),color .3s}
.abt.abi .abl .alt{grid-area:t;font:600 clamp(20px,1.9cqw,30px)/1.1 'Space Grotesk','DM Sans',sans-serif;letter-spacing:-.03em;transition:letter-spacing .5s cubic-bezier(.2,.8,.2,1),color .3s}
.abt.abi .abl .ald{grid-area:d;font-size:clamp(12px,.95cqw,14px);color:#9a928f;transition:color .3s}
.abt.abi .abl a:hover:after,.abt.abi .abl a:focus-visible:after{transform:scaleX(1)}
.abt.abi .abl a:hover .ar,.abt.abi .abl a:focus-visible .ar{transform:translate(4px,-4px);color:#c6ff3d}
.abt.abi .abl a:hover .t,.abt.abi .abl a:focus-visible .t{color:#c6ff3d;letter-spacing:-.015em}
.abt.abi .abl a:hover .d{color:#e9e9e4}
.abt.abi .abl a:focus-visible{outline:1px dashed #c6ff3d;outline-offset:4px}
@media(max-width:560px){
 .abt.abi .abl ul{grid-template-columns:1fr;gap:0}
 .abt.abi .abl a{grid-template-areas:"n a" "t a" "d d";padding:18px 0 16px;min-height:64px}
 .abt.abi .abl a:before{background:#ffffff22}
 .abt.abi .abl ul li:last-child a{border-bottom:1px solid #ffffff22}
 .abt.abi .abl .alar{align-self:center;font-size:20px}
 .abt.abi .abl .alt{font-size:24px}
}
@media(prefers-reduced-motion:reduce){.abt.abi .abl a:after,.abt.abi .abl .alar,.abt.abi .abl .alt{transition:none}}

/* ---- Standard spacing between sections (tablet + mobile only; desktop untouched) ---- */
@media(max-width:1100px){
  :root{--secgap:clamp(36px,7vw,56px)}
  #work .scene{padding:var(--secgap) 5vw}
  #about .abtx{padding-bottom:var(--secgap)}
  #reviews.rvw{margin-top:0;padding:var(--secgap) 0}
  #contact.cta{padding:var(--secgap) 6vw}
  #contact .ft{margin-top:calc(var(--secgap)*2)}
  #work{overflow-x:clip} /* the zoom-in effect must not make the page wider than the screen */
}
@media(max-width:760px){.gg-side{padding-bottom:var(--secgap)}}
/* Back button is for desktop; phones/tablets use the edge swipe instead */
@media(hover:none) and (pointer:coarse){.back{display:none!important}}
/* ===== Side navigation inside a craft (replaces the far-away bottom Back button) ===== */
.back{display:none!important}
.sidenav{position:fixed;z-index:60;left:max(2.2vw,16px);top:16vh;width:220px;display:flex;flex-direction:column;gap:4px;opacity:0;pointer-events:none;transform:translateX(-16px);transition:opacity .5s,transform .5s;color:#f2f2ee}
.sidenav.show{opacity:1;pointer-events:auto;transform:none}
.sidenav .sb{align-self:flex-start;background:#2a3338;color:#fff;border:1px solid #fff2;border-radius:99px;padding:10px 18px;font:600 13px 'DM Sans',sans-serif;cursor:pointer;transition:background .25s,transform .25s}
.sidenav .sb:hover{background:#3a464c;transform:translateX(-3px)}
.sidenav .sl{margin:22px 0 6px 2px;font:700 11px/1 'Space Grotesk',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9aa3a8}
.sidenav .si{display:flex;gap:12px;align-items:baseline;text-align:left;background:none;border:0;border-left:2px solid #ffffff26;color:#9aa3a8;padding:9px 12px;font:500 14px/1.25 'DM Sans',sans-serif;cursor:pointer;transition:color .25s,border-color .25s,padding .25s}
.sidenav .si b{font:700 11px 'Space Grotesk',sans-serif;opacity:.65;min-width:18px}
.sidenav .si:hover{color:#fff;padding-left:16px}
.sidenav .si.on{color:#fff;border-left-color:var(--c,#c6ff3d)}
:root[data-theme="light"] .sidenav{color:var(--fg)}
:root[data-theme="light"] .sidenav .sl,:root[data-theme="light"] .sidenav .si{color:#5d5a54}
:root[data-theme="light"] .sidenav .si{border-left-color:#0002}
:root[data-theme="light"] .sidenav .si:hover,:root[data-theme="light"] .sidenav .si.on{color:var(--fg)}
@media(min-width:901px){.det{padding-left:max(6vw,290px)}}
/* tighter hand-off from About to the timeline */
.tls{padding-bottom:30vh}
@media(max-width:1100px){.abt.abi .abtx{padding-bottom:3vh}}
@media(max-width:900px){
 .sidenav{left:0;right:0;top:0;width:auto;flex-direction:row;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:rgba(10,10,10,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);overflow-x:auto;transform:translateY(-100%);scrollbar-width:none}
 .sidenav::-webkit-scrollbar{display:none}
 .sidenav.show{transform:none}
 .sidenav .sb{flex:none;padding:8px 14px}
 .sidenav .sl{display:none}
 .sidenav .si{flex:none;white-space:nowrap;border:1px solid #ffffff2e;border-radius:99px;padding:8px 14px}
 .sidenav .si:hover{padding-left:14px}
 .sidenav .si b{display:none}
 .sidenav .si.on{background:#fff;color:#111;border-color:#fff}
 :root[data-theme="light"] .sidenav{background:rgba(245,243,238,.88)}
 :root[data-theme="light"] .sidenav .si{border-color:#0003}
 :root[data-theme="light"] .sidenav .si.on{background:#16171a;color:#fff}
 .det{padding:calc(env(safe-area-inset-top,0px) + 76px) 6vw 12vh}
 .det h2{font-size:clamp(34px,10.5vw,64px)}
 .det p{margin:12px 0 18px}
}

/* ===== Feedback dialog ===== */
button.fb{background:none;cursor:pointer;font-family:'DM Sans',sans-serif}
.fbm[hidden]{display:none}
.fbm .pn:focus{outline:0}
.fbm .gh{background:none;border:1px solid var(--ln);color:var(--fg);border-radius:99px;padding:9px 18px;font:600 13px 'DM Sans',sans-serif;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.fbm .gh:hover{background:var(--fg);color:var(--bg)}
.fbm .gh:disabled{opacity:.5;cursor:default}
.fbm .gh.arm{border-color:#e0302a;color:#e0302a}.fbm .gh.arm:hover{background:#e0302a;color:#fff}
.fbm [hidden]{display:none!important}
.fbm a.go{text-decoration:none}
.fbm .acs{display:flex;gap:10px;flex-wrap:wrap;align-items:center}

.fbm{--fb-accent:#e0302a;--fb-glow:#2e0806;--fb-ink:var(--fg);position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));visibility:hidden;opacity:0;transition:opacity .45s ease,visibility 0s linear .45s}
:root[data-theme="light"] .fbm{--fb-glow:#f6ecc4}
.fbm.on{visibility:visible;opacity:1;transition:opacity .45s ease,visibility 0s}
.fbm .scrim{position:absolute;inset:0;background:#000b;-webkit-backdrop-filter:blur(14px) saturate(120%);backdrop-filter:blur(14px) saturate(120%)}
:root[data-theme="light"] .fbm .scrim{background:#16171a99}
.fbm .pn{position:relative;width:min(560px,100%);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;scrollbar-width:none;background:radial-gradient(70% 50% at 100% 0%,var(--fb-glow),transparent 70%),var(--card);color:var(--fg);border:1px solid var(--ln);border-radius:28px;padding:clamp(26px,4.4vw,40px);box-shadow:0 40px 90px #0009,0 0 0 1px #ffffff0a inset;transform:translateY(26px) scale(.965);opacity:0;transition:transform .6s cubic-bezier(.2,.9,.3,1.1),opacity .45s ease}
.fbm .pn::-webkit-scrollbar{display:none}
.fbm.on .pn{transform:none;opacity:1}
.fbm .x{position:absolute;top:18px;right:18px;width:40px;height:40px;border-radius:50%;border:1px solid var(--ln);background:none;color:var(--fg);display:grid;place-items:center;cursor:pointer;transition:background .3s,color .3s,transform .45s cubic-bezier(.2,.9,.3,1.3)}
.fbm .x:hover{background:var(--fg);color:var(--bg);transform:rotate(90deg)}
.fbm .x svg{width:14px;height:14px}
.fbm .eb{display:flex;gap:8px;align-items:center;font-size:12px;letter-spacing:.04em;margin-bottom:18px}
.fbm .eb i{width:7px;height:7px;border-radius:50%;background:var(--fb-accent);box-shadow:0 0 0 0 #e0302a88;animation:pu 2s infinite}
.fbm h2{font-size:clamp(28px,5vw,40px);line-height:1.04;padding-right:44px}
.fbm h2 span{display:block;color:var(--mut)}
.fbm .sub{margin:14px 0 26px;font-size:14px;line-height:1.6;color:var(--mut);max-width:44ch}
.fbm form{display:grid;gap:18px}
.fbm .row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.fbm .fd{position:relative;display:grid;gap:8px}
.fbm label,.fbm .lb{font-size:12px;letter-spacing:.04em;color:var(--mut)}
.fbm .lb em,.fbm label em{font-style:normal;opacity:.7}
.fbm input[type=text],.fbm input[type=email],.fbm textarea{width:100%;font:500 15px/1.4 'DM Sans',sans-serif;color:var(--fg);background:#ffffff08;border:1px solid var(--ln);border-radius:14px;padding:14px 16px;outline:0;transition:border-color .3s,background .3s,box-shadow .3s}
:root[data-theme="light"] .fbm input[type=text],:root[data-theme="light"] .fbm input[type=email],:root[data-theme="light"] .fbm textarea{background:#16171a08}
.fbm textarea{min-height:128px;resize:vertical;line-height:1.55}
.fbm input::placeholder,.fbm textarea::placeholder{color:var(--mut);opacity:.75}
.fbm input:focus,.fbm textarea:focus{border-color:var(--fb-accent);background:#ffffff0d;box-shadow:0 0 0 4px #e0302a22}
:root[data-theme="light"] .fbm input:focus,:root[data-theme="light"] .fbm textarea:focus{background:#16171a0d}
.fbm [aria-invalid=true]{border-color:#e0302a}
.fbm .cnt{position:absolute;right:12px;bottom:10px;font-size:11px;color:var(--mut);pointer-events:none}
.fbm .chips{display:flex;flex-wrap:wrap;gap:8px}
.fbm .chips label{position:relative;cursor:pointer;color:var(--fg);letter-spacing:0}
.fbm .chips input{position:absolute;opacity:0;inset:0;cursor:pointer}
.fbm .chips span{display:inline-block;padding:9px 16px;border:1px solid var(--ln);border-radius:99px;font-size:13px;font-weight:600;transition:background .3s,color .3s,border-color .3s,transform .3s}
.fbm .chips label:hover span{transform:translateY(-1px);border-color:var(--mut)}
.fbm .chips input:checked+span{background:var(--fg);color:var(--bg);border-color:var(--fg)}
.fbm .chips input:focus-visible+span{outline:2px solid var(--fb-accent);outline-offset:3px}
.fbm .stars{display:flex;gap:4px;align-items:center}
.fbm .stars button{background:none;border:0;padding:2px;cursor:pointer;color:var(--ln);line-height:0;transition:transform .3s cubic-bezier(.2,.9,.3,1.4),color .25s}
.fbm .stars button svg{width:30px;height:30px;fill:currentColor}
.fbm .stars button.on{color:var(--fg)}
.fbm .stars button:hover{transform:scale(1.18) rotate(-6deg)}
.fbm .stars button:focus-visible{outline:2px solid var(--fb-accent);outline-offset:3px;border-radius:6px}
.fbm .stars .rt{margin-left:10px;font-size:13px;letter-spacing:0;color:var(--mut);min-width:80px}
.fbm .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.fbm .ft2{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:4px}
.fbm .nt{font-size:12px;color:var(--mut);max-width:30ch;line-height:1.5}
.fbm .go{display:inline-flex;align-items:center;gap:14px;background:var(--fg);color:var(--bg);border:0;border-radius:99px;padding:6px 6px 6px 24px;font:600 14px 'DM Sans',sans-serif;cursor:pointer;transition:transform .3s,opacity .3s}
.fbm .go i{font-style:normal;width:40px;height:40px;border-radius:50%;background:var(--bg);color:var(--fg);display:grid;place-items:center;font-size:18px;transition:transform .45s cubic-bezier(.2,.9,.3,1.3)}
.fbm .go:hover:not(:disabled) i{transform:translateX(5px)}
.fbm .go:disabled{opacity:.6;cursor:progress}
.fbm .go.ld i{animation:fbsp .9s linear infinite}
@keyframes fbsp{to{transform:rotate(360deg)}}
.fbm .er{min-height:18px;font-size:13px;color:#e0302a}
.fbm .ok{display:none;text-align:left;padding:10px 0 4px}
.fbm.done form,.fbm.done .hd2{display:none}
.fbm.done .ok{display:block;animation:fbup .7s cubic-bezier(.2,.9,.3,1.1)}
@keyframes fbup{from{opacity:0;transform:translateY(16px)}}
.fbm .ok .ck{width:68px;height:68px;border-radius:50%;border:1px solid var(--ln);display:grid;place-items:center;margin-bottom:26px;background:#2fd06a14}
.fbm .ok .ck svg{width:30px;height:30px;stroke:#2fd06a;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:30;stroke-dashoffset:30}
.fbm.done .ok .ck svg{animation:fbck .7s .25s cubic-bezier(.6,0,.2,1) forwards}
@keyframes fbck{to{stroke-dashoffset:0}}
.fbm .ok h2{padding:0}
.fbm .ok p{margin:14px 0 28px;font-size:14px;line-height:1.6;color:var(--mut);max-width:42ch}
html.fbl{overflow:hidden}
@media(max-width:560px){.fbm{align-items:end;padding:0}.fbm .pn{border-radius:26px 26px 0 0;max-height:94dvh;width:100%;padding-bottom:calc(26px + env(safe-area-inset-bottom));transform:translateY(60px)}.fbm .row{grid-template-columns:1fr}.fbm .ft2{flex-direction:column-reverse;align-items:stretch}.fbm .go{justify-content:space-between}.fbm .nt{max-width:none;text-align:center}}
@media(prefers-reduced-motion:reduce){.fbm,.fbm .pn,.fbm .x,.fbm .stars button{transition:none!important}.fbm.done .ok,.fbm.done .ok .ck svg{animation:none!important;stroke-dashoffset:0}}

/* ---- timeline tail: remove the empty gap after 2021 ---- */
/* timeline: pinned panel is 80vh so there is no dead band under the last entry */
.tls{height:80vh}
/* ---- All reviews page (full-screen, same URL, no extra file) ---- */
#rvPage{position:fixed;inset:0;z-index:55;overflow-y:auto;overscroll-behavior:contain;background:#0a0a0a radial-gradient(60% 40% at 15% 0%,#2e0806,transparent 70%);color:#f2f2ee;opacity:0;visibility:hidden;transform:translateY(24px);transition:opacity .45s ease,transform .55s cubic-bezier(.2,.8,.2,1),visibility 0s linear .55s}
#rvPage.on{opacity:1;visibility:visible;transform:none;transition:opacity .45s ease,transform .55s cubic-bezier(.2,.8,.2,1)}
#rvPage .rp-top{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:calc(14px + env(safe-area-inset-top,0px)) 6vw 14px;background:linear-gradient(#0a0a0af2,#0a0a0a00)}
#rvPage .rp-top b{font:700 18px 'Space Grotesk',sans-serif}
#rvPage .rp-x{display:inline-flex;align-items:center;gap:8px;background:none;color:#f2f2ee;border:1px solid #ffffff2e;border-radius:99px;padding:9px 18px;font:600 14px 'DM Sans',sans-serif;cursor:pointer;transition:border-color .3s,background .3s}
#rvPage .rp-x:hover{border-color:#fff9;background:#ffffff0f}
#rvPage .rp-w{width:min(1120px,100% - 12vw);margin-inline:auto}
#rvPage .rp-h{padding:clamp(36px,7vw,90px) 0 clamp(20px,3vw,36px)}
#rvPage .rp-h h2{font-size:clamp(38px,7vw,92px);line-height:.98}#rvPage .rp-h h2 span{display:block;color:#ff5a4f}
#rvPage .rp-h p{max-width:52ch;color:#c9c4c1;margin-top:clamp(14px,2vw,24px)}
#rvPage .rp-sum{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;margin-top:clamp(20px,3vw,32px)}
#rvPage .rp-sum[hidden]{display:none}
#rvPage .rp-big{font:700 clamp(44px,5vw,66px)/1 'Space Grotesk',sans-serif;letter-spacing:-.05em}
#rvPage .rp-st{color:#ffc247;letter-spacing:2px;font-size:18px;white-space:nowrap;display:block}
#rvPage .rp-sum small{color:#9b9391;font-size:14px}
#rvPage .rp-grid{columns:3 300px;column-gap:20px;padding:clamp(14px,2.5vw,28px) 0 clamp(30px,5vw,60px)}
#rvPage .rp-c{break-inside:avoid;margin:0 0 20px;padding:clamp(20px,2.2vw,28px);background:#151111;border:1px solid #ffffff1f;border-radius:20px;border-top:3px solid var(--c,#2f6fd0)}
#rvPage .rp-c q{display:block;quotes:none;margin:12px 0 22px;font-size:16px;line-height:1.7;color:#e6e2df}
#rvPage .rp-who{display:flex;align-items:center;gap:12px}
#rvPage .rp-av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--c,#2f6fd0);color:#fff;font:700 14px 'Space Grotesk',sans-serif;flex:none}
#rvPage .rp-who b{display:block;font-size:15px;line-height:1.25}#rvPage .rp-who small{color:#9b9391;font-size:13px}
#rvPage .rp-foot{border-top:1px solid #ffffff1f;padding:clamp(36px,5vw,64px) 0 calc(clamp(48px,6vw,80px) + env(safe-area-inset-bottom,0px));display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px}
#rvPage .rp-foot h3{font-size:clamp(26px,3.4vw,42px);line-height:1.05}
#rvPage .rp-btn{display:inline-flex;align-items:center;justify-content:center;padding:14px 26px;border-radius:99px;border:0;background:#f2f2ee;color:#111;font:600 14px/1 'DM Sans',sans-serif;cursor:pointer;transition:background .3s,transform .3s}
#rvPage .rp-btn:hover{background:#c6ff3d;transform:translateY(-2px)}
html.rpl{overflow:hidden}
@media(max-width:820px){#rvPage .rp-foot{flex-direction:column;align-items:stretch}#rvPage .rp-btn{width:100%;padding:16px}}
@media(prefers-reduced-motion:reduce){#rvPage,#rvPage.on{transition-duration:.01s}}
/* few reviews: cards float gently; 4+ reviews: scrolling strip */
@keyframes rvfl{0%,100%{transform:translateY(0) rotate(-.6deg)}50%{transform:translateY(-12px) rotate(.6deg)}}
.mq.fl{overflow:visible;cursor:default;-webkit-mask:none;mask:none}
.mq.fl .mt{width:auto;flex-wrap:wrap;gap:22px}
.mq.fl .rc{animation:rvfl 6s ease-in-out infinite}
.mq.fl .rc:nth-child(2){animation-delay:-2s}.mq.fl .rc:nth-child(3){animation-delay:-4s}

/* service enquiry chooser */
#svDlg{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.66);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s linear .3s}
#svDlg.on{opacity:1;visibility:visible;transition:opacity .3s}
#svDlg .sv-c{position:relative;width:min(440px,100%);background:#151111;color:#f2f2ee;border:1px solid #ffffff24;border-radius:22px;padding:28px 24px 22px;box-shadow:0 30px 80px rgba(0,0,0,.6);transform:translateY(18px) scale(.97);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
#svDlg.on .sv-c{transform:none}
#svDlg h3{margin:0 34px 6px 0;font:700 22px/1.15 'Space Grotesk','DM Sans',sans-serif;letter-spacing:-.02em}
#svDlg p{margin:0 0 18px;font:400 14px/1.5 'DM Sans',sans-serif;color:#bdb7b4}
#svDlg .sv-x{position:absolute;top:14px;right:14px;width:34px;height:34px;display:grid;place-items:center;border:0;border-radius:50%;background:none;color:#bdb7b4;font-size:16px;cursor:pointer}
#svDlg .sv-x:hover{background:#ffffff14;color:#fff}
#svDlg .sv-l{display:grid;gap:10px}
#svDlg .sv-l a{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:14px;border:1px solid #ffffff2e;color:inherit;text-decoration:none;font:600 15px 'DM Sans',sans-serif;transition:background .25s,color .25s,border-color .25s,transform .25s}
#svDlg .sv-l a:hover,#svDlg .sv-l a:focus-visible{background:#bbff19;border-color:#bbff19;color:#111;transform:translateY(-1px);outline:0}
#svDlg .sv-l svg{width:24px;height:24px;flex:none}
#svDlg .sv-l small{display:block;font:400 12px 'DM Sans',sans-serif;opacity:.7;margin-top:1px}
#svDlg .sv-n{min-height:18px;margin:12px 0 0;font-size:13px;color:#bbff19}#svDlg .sv-n:empty{display:none}
:root[data-theme="light"] #svDlg .sv-c{background:#fbfaf6;color:#16171a;border-color:#0002}
:root[data-theme="light"] #svDlg p,:root[data-theme="light"] #svDlg .sv-x{color:#5b5f66}
:root[data-theme="light"] #svDlg .sv-l a{border-color:#0003}
:root[data-theme="light"] #svDlg .sv-l a:hover,:root[data-theme="light"] #svDlg .sv-l a:focus-visible{background:#16171a;border-color:#16171a;color:#f4f3ef}
:root[data-theme="light"] #svDlg .sv-n{color:#1b7f4b}
@media(prefers-reduced-motion:reduce){#svDlg,#svDlg .sv-c{transition:none}}
/* All reviews page: coloured gradient boxes like the homepage strip */
#rvPage .rp-c{position:relative;overflow:hidden;border:0;background:linear-gradient(160deg,var(--c),color-mix(in srgb,var(--c),#000 55%));color:#fff;box-shadow:0 14px 26px #0006}
#rvPage .rp-c:after{content:"\201D";position:absolute;top:-6px;right:16px;font:700 90px/1 Georgia,serif;color:#ffffff2e;pointer-events:none}
#rvPage .rp-c q{color:#fff}
#rvPage .rp-c .rp-st{color:#fff}
#rvPage .rp-c .rp-av{background:#fff;color:#111}
#rvPage .rp-c .rp-who small{color:#ffffffbf;letter-spacing:.04em;text-transform:uppercase;font-size:11px}

/* ---- spacing fixes: one standard gap (14vh) between About and the timeline ---- */
.abt.abi{padding-bottom:14vh}
.abt.abi .abtx{padding-bottom:0}
.tl{margin-top:0}
.tls{padding-bottom:0}
@media(max-width:760px){
 .abt.abi{padding-bottom:14vh}
 .tl{margin-top:0}
 .tls{align-content:center;gap:4vh;padding-top:8vh}
 .ent{margin-bottom:3vh}
}
/* softer shading at the About -> timeline seam */
.tl:before{height:8vh;opacity:.5}
.tl{background:radial-gradient(70% 40% at 20% 30%,#2a0907,#0a0a0a 70%)}
:root[data-theme="light"] .tl{background:radial-gradient(70% 40% at 20% 30%,#f9f2d8,var(--bg) 70%)}
/* tighter About -> timeline gap */
.abt.abi,.abt.abi .abtx{padding-bottom:4vh!important}
.tl{margin-top:0!important}
.tl:before{display:none}
.tls{align-items:start!important;align-content:start!important;padding-top:10vh!important;padding-bottom:0!important}
@media(max-width:760px){.tls{padding-top:11vh!important;gap:3vh!important}.yr{margin-top:0}}
.cs+.cs{margin-top:16vh;padding-top:12vh;border-top:1px solid #ffffff22}:root[data-theme="light"] .cs+.cs{border-top-color:#0002}.det .wk[role=button]{cursor:pointer}.det .wk[role=button]:focus-visible{outline:2px solid #c6ff3d;outline-offset:3px}.wlb{position:fixed;inset:0;z-index:90;display:grid;place-items:center;padding:4vh 4vw;background:#000c;opacity:0;transition:opacity .3s;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.wlb.on{opacity:1}.wlbx{position:relative;width:min(900px,100%);max-height:92vh;overflow:auto;border-radius:18px;background:#1b2327;color:#f2f2ee;border:1px solid #fff2;transform:translateY(18px) scale(.98);transition:transform .4s cubic-bezier(.2,.8,.2,1)}.wlb.on .wlbx{transform:none}.wlbp{aspect-ratio:16/10;display:grid;place-items:center;background:var(--g);font:700 clamp(22px,4vw,44px) 'Space Grotesk',sans-serif;color:#fff}.wlbp img{width:100%;height:100%;object-fit:cover;display:block}.wlbi{padding:20px 24px 26px}.wlbi small{color:#c6ff3d;font:11px ui-monospace,monospace;text-transform:uppercase}.wlbi h3{font-size:clamp(22px,3vw,32px);margin-top:6px}.wlbi p{margin:10px 0 0;color:#9aa3a8;max-width:60ch}.wlbc{position:absolute;top:12px;right:12px;z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid #fff3;background:#000a;color:#fff;font:400 24px/1 sans-serif;cursor:pointer}:root[data-theme="light"] .wlbx{background:#fff;color:var(--fg);border-color:#0002}:root[data-theme="light"] .wlbi small{color:#07808f}:root[data-theme="light"] .wlbi p{color:#5d5a54}.wlbb{position:absolute;top:12px;left:12px;z-index:2;padding:9px 16px;border-radius:99px;border:1px solid #fff3;background:#000a;color:#fff;font:600 13px 'DM Sans',sans-serif;cursor:pointer;transition:background .25s,transform .25s}.wlbb:hover{background:#000;transform:translateX(-2px)}.wlbb:focus-visible,.wlbc:focus-visible,.wla:focus-visible{outline:2px solid #c6ff3d;outline-offset:3px}.wla{position:fixed;top:50%;z-index:3;width:48px;height:48px;margin-top:-24px;border-radius:50%;border:1px solid #fff3;background:#000b;color:#fff;font:400 30px/1 sans-serif;cursor:pointer;display:grid;place-items:center;padding:0 0 4px}.wla[hidden]{display:none}.wlp{left:max(10px,2vw)}.wln{right:max(10px,2vw)}.wlbl{display:inline-block;margin-top:16px;padding:10px 18px;border-radius:99px;background:#c6ff3d;color:#111;font:700 13px 'DM Sans',sans-serif;text-decoration:none}.wlbp{touch-action:pan-y}@media(hover:none) and (pointer:coarse){.wla{display:none}}@media(max-width:760px) and (min-height:700px){.tl .tls{height:70vh}.tls .rail{height:40vh}}.tls .rail{overflow:visible;clip-path:inset(0 -24px 0 -14px)}.tls .rail .ent{transform:translateY(calc(var(--off,0px) + (var(--k) - var(--a,0))*var(--str,260px)))}.tls .rail .dot{top:var(--dt,0px);transition:top .55s cubic-bezier(.22,.8,.2,1)}.cpg{position:relative;width:100%;aspect-ratio:21/9;max-height:46vh;margin:0 0 4vh;border-radius:18px;background-size:cover;background-position:center;display:flex;align-items:flex-end;overflow:hidden}.cpt{padding:clamp(14px,3vw,28px);color:#fff;font-weight:600;font-size:clamp(16px,2.4vw,26px);letter-spacing:-.01em;text-shadow:0 2px 14px #0008}@media(max-width:640px){.cpg{aspect-ratio:16/10;border-radius:14px}}
</style><script>try{if(sessionStorage.getItem('pt')){document.documentElement.classList.add('cover')}}catch(e){}</script><style>.door.hasimg{background:linear-gradient(180deg,#0000 40%,#000b),var(--img) center/cover no-repeat}.door.hasimg:before{opacity:.25}.door.hasimg .tt{text-shadow:0 2px 12px #000a}.fm .cvp{display:block;width:100%;max-height:140px;object-fit:cover;border-radius:8px;margin-top:6px}.fm .cvr{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px}.fm .cvr input{width:auto}</style><style>.cpg{position:relative;height:clamp(150px,26vw,320px);border-radius:18px;margin:0 0 clamp(22px,4vw,40px);overflow:hidden;display:flex;align-items:flex-end;padding:clamp(16px,3vw,32px);color:#fff;box-shadow:0 24px 50px #0006}.cpg .cpt{font:600 clamp(14px,1.8vw,20px)/1.3 'Space Grotesk',sans-serif;max-width:560px;text-shadow:0 2px 14px #000a}.cpg .cpe{position:absolute;top:12px;right:12px;border:0;border-radius:999px;padding:8px 14px;background:#fff;color:#111;font:600 13px 'Space Grotesk',sans-serif;cursor:pointer}.det.open .cpg{animation:rise2 .9s .2s backwards cubic-bezier(.2,.8,.2,1)}</style><style>.wkft{display:grid;place-content:center;gap:6px;text-align:center;width:100%;height:100%;min-height:120px;background:linear-gradient(135deg,#10181c,#1b2a30);color:#c6ff3d;padding:12px;overflow:hidden}
.wkft b{font:700 clamp(22px,3vw,34px)/1 'Space Grotesk','DM Sans',sans-serif;letter-spacing:.04em}
.wkft small{color:#9aa3a8!important;font:11px ui-monospace,monospace;text-transform:none!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.wk .pv video,.th video{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.th .wkft{min-height:0;padding:2px}.th .wkft b{font-size:13px}.th .wkft small{display:none}
.wlb{padding:0;display:block;background:#000;-webkit-backdrop-filter:none;backdrop-filter:none}
.wlbx,:root[data-theme="light"] .wlbx{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-height:none;border-radius:0;border:0;background:#000;color:#f2f2ee;display:flex;flex-direction:column;overflow:hidden;transform:none}
.wlbp{position:relative;flex:1 1 auto;min-height:0;aspect-ratio:auto;background:var(--g,#000);display:grid;place-items:center;overflow:hidden}
.wlbp img,.wlbp video{width:100%;height:100%;object-fit:contain;background:#000;display:block}
.wlbp iframe{width:100%;height:100%;border:0;background:#fff}.wlbp audio{width:min(560px,90%)}
.wlbp .wkft{width:min(420px,80%);height:auto;border-radius:18px;padding:40px 20px}.wlbp .wkft b{font-size:64px}
.wlbi,:root[data-theme="light"] .wlbi{flex:0 0 auto;max-height:34vh;overflow:auto;padding:14px clamp(16px,4vw,40px) calc(16px + env(safe-area-inset-bottom,0px));background:#0b0f11}
:root[data-theme="light"] .wlbi small{color:#c6ff3d}:root[data-theme="light"] .wlbi p{color:#9aa3a8}.wlbi p{max-width:80ch}
.wlbf{right:58px}.wlbl{margin-right:10px}.wkpdf{width:100%;height:100%;overflow:auto;background:#1a1a1a;padding:10px;box-sizing:border-box;color:#aaa;-webkit-user-select:none;user-select:none}.wkpdf canvas{display:block;margin:0 auto 12px;background:#fff;max-width:100%;pointer-events:none}.wkpdf iframe{width:100%;height:100%;border:0}
/* true full screen: hide the info panel and Back button, media fills the screen */
.wlb:fullscreen .wlbi{display:none}.wlb:fullscreen .wlbb{display:none}.wlb:fullscreen .wlbp{flex:1 1 100%;height:100%}
.wlb:-webkit-full-screen .wlbi{display:none}.wlb:-webkit-full-screen .wlbb{display:none}.wlb:-webkit-full-screen .wlbp{flex:1 1 100%;height:100%}
/* From Uiverse.io by Nawsome - https://uiverse.io/Nawsome/wet-mayfly-23
   MIT License, Copyright (c) Nawsome */
.wkld{--dur:1s;position:relative;width:12em;height:12em;font-size:14px}
.wkld .wheel,.wkld .hamster,.wkld .hamster div,.wkld .spoke{position:absolute}
.wkld .wheel,.wkld .spoke{border-radius:50%;top:0;left:0;width:100%;height:100%}
.wkld .wheel{background:radial-gradient(100% 100% at center,hsla(0,0%,60%,0) 47.8%,hsl(0,0%,60%) 48%);z-index:2}
.wkld .hamster{animation:wk-hamster var(--dur) ease-in-out infinite;top:50%;left:calc(50% - 3.5em);width:7em;height:3.75em;transform:rotate(4deg) translate(-0.8em,1.85em);transform-origin:50% 0;z-index:1}
.wkld .hamster__head{animation:wk-hamsterHead var(--dur) ease-in-out infinite;background:hsl(30,90%,55%);border-radius:70% 30% 0 100% / 40% 25% 25% 60%;box-shadow:0 -0.25em 0 hsl(30,90%,80%) inset,0.75em -1.55em 0 hsl(30,90%,90%) inset;top:0;left:-2em;width:2.75em;height:2.5em;transform-origin:100% 50%}
.wkld .hamster__ear{animation:wk-hamsterEar var(--dur) ease-in-out infinite;background:hsl(0,90%,85%);border-radius:50%;box-shadow:-0.25em 0 hsl(30,90%,55%) inset;top:-0.25em;right:-0.25em;width:0.75em;height:0.75em;transform-origin:50% 75%}
.wkld .hamster__eye{animation:wk-hamsterEye var(--dur) linear infinite;background-color:hsl(0,0%,0%);border-radius:50%;top:0.375em;left:1.25em;width:0.5em;height:0.5em}
.wkld .hamster__nose{background:hsl(0,90%,75%);border-radius:35% 65% 85% 15% / 70% 50% 50% 30%;top:0.75em;left:0;width:0.2em;height:0.25em}
.wkld .hamster__body{animation:wk-hamsterBody var(--dur) ease-in-out infinite;background:hsl(30,90%,90%);border-radius:50% 30% 50% 30% / 15% 60% 40% 40%;box-shadow:0.1em 0.75em 0 hsl(30,90%,55%) inset,0.15em -0.5em 0 hsl(30,90%,80%) inset;top:0.25em;left:2em;width:4.5em;height:3em;transform-origin:17% 50%;transform-style:preserve-3d}
.wkld .hamster__limb--fr,.wkld .hamster__limb--fl{clip-path:polygon(0 0,100% 0,70% 80%,60% 100%,0% 100%,40% 80%);top:2em;left:0.5em;width:1em;height:1.5em;transform-origin:50% 0}
.wkld .hamster__limb--fr{animation:wk-hamsterFRLimb var(--dur) linear infinite;background:linear-gradient(hsl(30,90%,80%) 80%,hsl(0,90%,75%) 80%);transform:rotate(15deg) translateZ(-1px)}
.wkld .hamster__limb--fl{animation:wk-hamsterFLLimb var(--dur) linear infinite;background:linear-gradient(hsl(30,90%,90%) 80%,hsl(0,90%,85%) 80%);transform:rotate(15deg)}
.wkld .hamster__limb--br,.wkld .hamster__limb--bl{border-radius:0.75em 0.75em 0 0;clip-path:polygon(0 0,100% 0,100% 30%,70% 90%,70% 100%,30% 100%,40% 90%,0% 30%);top:1em;left:2.8em;width:1.5em;height:2.5em;transform-origin:50% 30%}
.wkld .hamster__limb--br{animation:wk-hamsterBRLimb var(--dur) linear infinite;background:linear-gradient(hsl(30,90%,80%) 90%,hsl(0,90%,75%) 90%);transform:rotate(-25deg) translateZ(-1px)}
.wkld .hamster__limb--bl{animation:wk-hamsterBLLimb var(--dur) linear infinite;background:linear-gradient(hsl(30,90%,90%) 90%,hsl(0,90%,85%) 90%);transform:rotate(-25deg)}
.wkld .hamster__tail{animation:wk-hamsterTail var(--dur) linear infinite;background:hsl(0,90%,85%);border-radius:0.25em 50% 50% 0.25em;box-shadow:0 -0.2em 0 hsl(0,90%,75%) inset;top:1.5em;right:-0.5em;width:1em;height:0.5em;transform:rotate(30deg) translateZ(-1px);transform-origin:0.25em 0.25em}
.wkld .spoke{animation:wk-spoke var(--dur) linear infinite;background:radial-gradient(100% 100% at center,hsl(0,0%,60%) 4.8%,hsla(0,0%,60%,0) 5%),linear-gradient(hsla(0,0%,55%,0) 46.9%,hsl(0,0%,65%) 47% 52.9%,hsla(0,0%,65%,0) 53%) 50% 50% / 99% 99% no-repeat}
@keyframes wk-hamster{from,to{transform:rotate(4deg) translate(-0.8em,1.85em)}50%{transform:rotate(0) translate(-0.8em,1.85em)}}
@keyframes wk-hamsterHead{from,25%,50%,75%,to{transform:rotate(0)}12.5%,37.5%,62.5%,87.5%{transform:rotate(8deg)}}
@keyframes wk-hamsterEye{from,90%,to{transform:scaleY(1)}95%{transform:scaleY(0)}}
@keyframes wk-hamsterEar{from,25%,50%,75%,to{transform:rotate(0)}12.5%,37.5%,62.5%,87.5%{transform:rotate(12deg)}}
@keyframes wk-hamsterBody{from,25%,50%,75%,to{transform:rotate(0)}12.5%,37.5%,62.5%,87.5%{transform:rotate(-2deg)}}
@keyframes wk-hamsterFRLimb{from,25%,50%,75%,to{transform:rotate(50deg) translateZ(-1px)}12.5%,37.5%,62.5%,87.5%{transform:rotate(-30deg) translateZ(-1px)}}
@keyframes wk-hamsterFLLimb{from,25%,50%,75%,to{transform:rotate(-30deg)}12.5%,37.5%,62.5%,87.5%{transform:rotate(50deg)}}
@keyframes wk-hamsterBRLimb{from,25%,50%,75%,to{transform:rotate(-60deg) translateZ(-1px)}12.5%,37.5%,62.5%,87.5%{transform:rotate(20deg) translateZ(-1px)}}
@keyframes wk-hamsterBLLimb{from,25%,50%,75%,to{transform:rotate(20deg)}12.5%,37.5%,62.5%,87.5%{transform:rotate(-60deg)}}
@keyframes wk-hamsterTail{from,25%,50%,75%,to{transform:rotate(30deg) translateZ(-1px)}12.5%,37.5%,62.5%,87.5%{transform:rotate(10deg) translateZ(-1px)}}
@keyframes wk-spoke{from{transform:rotate(0)}to{transform:rotate(-1turn)}}
.wkpdf{position:relative}.wkldw{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
</style><script>window.WK=(function(){
 document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('.wlbp,.wkpdf'))e.preventDefault()});
 document.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest('.wlbp,.wkpdf'))e.preventDefault()});
 var pj;function loadPdfJs(){return pj||(pj=new Promise(function(res,rej){
  if(window.pdfjsLib)return res(window.pdfjsLib);
  var base='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/',x=document.createElement('script');
  x.src=base+'pdf.min.js';
  x.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.js';res(window.pdfjsLib)};
  x.onerror=function(e){pj=null;x.remove();rej(e)};   /* allow a retry after a network error */
  document.head.appendChild(x)}))}
 /* From Uiverse.io by Nawsome - https://uiverse.io/Nawsome/wet-mayfly-23 | MIT License, Copyright (c) Nawsome */
 var HAMSTER='<div class="wkld" aria-label="Loading PDF" role="img"><div class="wheel"></div><div class="hamster"><div class="hamster__body"><div class="hamster__head"><div class="hamster__ear"></div><div class="hamster__eye"></div><div class="hamster__nose"></div></div><div class="hamster__limb hamster__limb--fr"></div><div class="hamster__limb hamster__limb--fl"></div><div class="hamster__limb hamster__limb--br"></div><div class="hamster__limb hamster__limb--bl"></div><div class="hamster__tail"></div></div></div><div class="spoke"></div></div>';
 var docs={},watch={};
 function getDoc(u){return docs[u]||(docs[u]=loadPdfJs().then(function(L){var t=L.getDocument({url:u,isEvalSupported:false});
  t.onProgress=function(p){var pct=p.total?Math.min(99,Math.round(p.loaded/p.total*100))+'%':(p.loaded/1048576).toFixed(1)+' MB';if(watch[u])watch[u](pct)};
  return t.promise}).catch(function(e){delete docs[u];throw e}))}
 function pdfView(u,pv){
  var box=document.createElement('div');box.className='wkpdf';box.innerHTML='<div class="wkldw">'+HAMSTER+'</div>';
  var loader=box.firstChild,label=document.createElement('span');label.style.cssText='font:600 13px sans-serif;color:#c6ff3d';label.textContent='Loading\u2026';loader.appendChild(label);
  watch[u]=function(x){label.textContent='Loading '+x};
  if(pv){var im=document.createElement('img');im.src=pv;im.alt='';im.style.cssText='position:absolute;z-index:1;left:10px;top:10px;width:calc(100% - 20px);height:auto;background:#fff';box.replaceChild(im,loader);loader=im}
  function fail(err){console.error('PDF preview failed:',err);box.textContent='Preview unavailable right now.'}
  getDoc(u).then(function(d){
   return d.getPage(1).then(function(first){
    var v=first.getViewport({scale:1});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
     if(!e.isIntersecting)return;var c=e.target,n=+c.dataset.n;io.unobserve(c);
     d.getPage(n).then(function(p){
      var b=p.getViewport({scale:1}),vp=p.getViewport({scale:(box.clientWidth-20)/b.width*Math.min(devicePixelRatio||1,2)});
      c.width=vp.width;c.height=vp.height;
      return p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise
     }).then(function(){if(n===1)loader.remove()}).catch(fail)
    })},{root:box,rootMargin:'200px'});
    for(var n=1;n<=d.numPages;n++){
     var c=document.createElement('canvas');c.dataset.n=n;c.width=v.width;c.height=v.height;
     c.style.width='100%';c.style.height='auto';box.appendChild(c);io.observe(c)}
   })
  }).catch(fail);
  return box}
 var IM=/^(jpe?g|png|gif|webp|avif|svg|bmp|ico)$/,VI=/^(mp4|webm|mov|m4v|ogv)$/,AU=/^(mp3|wav|ogg|m4a|aac|flac)$/,TX=/^(txt|md|csv|json)$/;
 function ext(w){var n=String(w.fn||w.img||'').split(/[?#]/)[0].toLowerCase(),m=n.match(/\.([a-z0-9]{1,5})$/);return m?m[1]:''}
 function kind(w){var t=String(w.ft||'').toLowerCase(),e=ext(w);
  if(/^image\//.test(t))return'image';if(/^video\//.test(t))return'video';if(/^audio\//.test(t))return'audio';
  if(t==='application/pdf'||e==='pdf')return'pdf';if(/^text\/(plain|csv|markdown)/.test(t)||t==='application/json'||TX.test(e))return'text';
  if(IM.test(e)||/^data:image\//.test(w.img||''))return'image';if(VI.test(e))return'video';if(AU.test(e))return'audio';
  return((t&&t!=='application/octet-stream')||w.fn)?'file':'image'}
 function mk(t,c){var x=document.createElement(t);if(c)x.className=c;return x}
 function media(w,full){var k=kind(w),u=w.img,e;
  if(k==='image'){e=mk('img');e.src=u;e.alt=w.t||'';e.draggable=false;if(!full)e.loading='lazy';return e}
  if(k==='video'){e=mk('video');e.src=full?u:u+'#t=0.1';e.preload='metadata';e.playsInline=true;if(full){e.controls=true;e.setAttribute('controlsList','nodownload');e.disablePictureInPicture=true}else e.muted=true;return e}
  if(full&&k==='audio'){e=mk('audio');e.src=u;e.controls=true;e.setAttribute('controlsList','nodownload');return e}
  if(full&&k==='pdf')return pdfView(u,w.pv);
  if(!full&&k==='pdf'&&w.pv){e=mk('img');e.src=w.pv;e.alt=w.t||'';e.draggable=false;e.loading='lazy';var hot=function(){new Image().src=w.pv;getDoc(u).catch(function(){})};e.addEventListener('pointerenter',hot);e.addEventListener('touchstart',hot,{passive:true});return e}
  if(full&&k==='text'){e=mk('iframe');e.src=u;e.title=w.t||'';return e}
  e=mk('div','wkft');if(!full&&k==='pdf'){var warm=function(){getDoc(u).catch(function(){})};e.addEventListener('pointerenter',warm);e.addEventListener('touchstart',warm,{passive:true});loadPdfJs().catch(function(){})}var b=mk('b');b.textContent=(ext(w)||k).slice(0,5).toUpperCase();e.appendChild(b);
  if(w.fn){var s=mk('small');s.textContent=w.fn;e.appendChild(s)}return e}
 function poster(u){return getDoc(u).then(function(d){return d.getPage(1)}).then(function(p){var b=p.getViewport({scale:1}),vp=p.getViewport({scale:2400/b.width}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
  return p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise.then(function(){return new Promise(function(res){c.toBlob(res,'image/webp',.95)})})}).then(function(b){return new File([b],b.type==='image/webp'?'preview.webp':'preview.png',{type:b.type})})}
 return{kind:kind,media:media,poster:poster}})();</script></head><body><div class="pt" id="pt"><span>AN.</span><i></i></div><div class="pre" id="pre"><div><span>AN.</span><i></i></div></div><i class="bar"></i>
<header class="nav"><a class="sg" href="#top" style="color:inherit;text-decoration:none;font-weight:700">AN.</a><nav><a href="#top">Home</a><a href="#work">Work</a><a href="#about">My story</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></nav></header>
<section class="gg-hero" id="top"><div class="gg-stage">
<div class="gg-media"><canvas id="ggc" role="img" aria-label="Abhilash Narayan"></canvas></div>
<h1 class="gg-name"><span class="gg-fn">Abhilash</span><span class="gg-ln">Narayan</span></h1>
<div class="gg-side"><div class="gg-info"><p class="gg-eb"><i></i>Senior graphic designer, available for selected projects</p><p class="gg-pr"><span>Five years of turning concepts into bold visual stories:</span> <span>branding, character design and digital art.</span></p></div></div>
</div></section>
<section class="dark" id="work"><div class="scene" id="scene"><h2 class="rv">Magic happens inside every craft</h2><div class="doors" id="doors"></div></div></section>
<div class="det" id="det"></div><button class="back" id="back">← Back to all crafts</button><aside class="sidenav" id="sidenav" aria-label="Craft navigation"></aside>
<section class="abt abi dark" id="about"><div class="in"><div class="abw"><img src="assets/about-1.webp" alt="" draggable="false"><img class="abcut" src="assets/about-2.webp" alt="" aria-hidden="true" draggable="false"><div class="svorb" aria-label="Tools: Adobe Photoshop, Adobe Illustrator, Adobe Animate, AI Tools (ChatGPT, Gemini, Claude, Magnific AI, Ideogram), Autodesk Maya, Canva, Sketchbook"><span title="Adobe Photoshop"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#001e36" stroke="#31a8ff" stroke-width="2.5"/><text x="24" y="31.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="21" fill="#31a8ff">Ps</text></svg></span><span title="Adobe Illustrator"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#330000" stroke="#ff9a00" stroke-width="2.5"/><text x="24" y="31.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="21" fill="#ff9a00">Ai</text></svg></span><span title="Adobe Animate"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#00005b" stroke="#9999ff" stroke-width="2.5"/><text x="24" y="31.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="21" fill="#9999ff">An</text></svg></span><span title="AI Tools: ChatGPT, Gemini, Claude, Magnific AI, Ideogram"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="aiq"><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#0d0d0d" stroke="#10a37f" stroke-width="2.5"/><g fill="none" stroke="#fff" stroke-width="1.9"><ellipse cx="24" cy="17.2" rx="3.5" ry="7" transform="rotate(0 24 24)"/><ellipse cx="24" cy="17.2" rx="3.5" ry="7" transform="rotate(60 24 24)"/><ellipse cx="24" cy="17.2" rx="3.5" ry="7" transform="rotate(120 24 24)"/><ellipse cx="24" cy="17.2" rx="3.5" ry="7" transform="rotate(180 24 24)"/><ellipse cx="24" cy="17.2" rx="3.5" ry="7" transform="rotate(240 24 24)"/><ellipse cx="24" cy="17.2" rx="3.5" ry="7" transform="rotate(300 24 24)"/></g></g><g class="aiq"><defs><linearGradient id="lgGem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4285f4"/><stop offset=".55" stop-color="#9b72cb"/><stop offset="1" stop-color="#d96570"/></linearGradient></defs><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#0b1020" stroke="#8ab4f8" stroke-width="2.5"/><path d="M24 8C25.3 18 30 22.7 40 24 30 25.3 25.3 30 24 40 22.7 30 18 25.3 8 24 18 22.7 22.7 18 24 8z" fill="url(#lgGem)"/></g><g class="aiq"><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#d97757" stroke="#f0a98c" stroke-width="2.5"/><g stroke="#faf5ec" stroke-width="2.8" stroke-linecap="round"><line x1="24.0" y1="20.8" x2="24.0" y2="9.5"/><line x1="25.6" y1="21.2" x2="28.8" y2="15.8"/><line x1="26.8" y1="22.4" x2="34.8" y2="17.8"/><line x1="27.2" y1="24.0" x2="34.0" y2="24.0"/><line x1="26.8" y1="25.6" x2="36.1" y2="31.0"/><line x1="25.6" y1="26.8" x2="28.5" y2="31.8"/><line x1="24.0" y1="27.2" x2="24.0" y2="37.0"/><line x1="22.4" y1="26.8" x2="18.8" y2="33.1"/><line x1="21.2" y1="25.6" x2="11.4" y2="31.2"/><line x1="20.8" y1="24.0" x2="14.5" y2="24.0"/><line x1="21.2" y1="22.4" x2="13.6" y2="18.0"/><line x1="22.4" y1="21.2" x2="18.7" y2="14.9"/></g></g><g class="aiq"><defs><linearGradient id="lgMag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5ea8"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#12101c" stroke="url(#lgMag)" stroke-width="2.5"/><text x="22" y="32" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="22" fill="#fff">M</text><path d="M37 8c.5 3.4 1.600 4.500 5 5-3.400.5-4.500 1.600-5 5-.5-3.400-1.600-4.500-5-5 3.400-.5 4.500-1.600 5-5z" fill="url(#lgMag)"/></g><g class="aiq"><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="#0f0f0f" stroke="#ffb347" stroke-width="2.5"/><circle cx="24" cy="14" r="3.2" fill="#fff"/><rect x="20.8" y="20.5" width="6.4" height="16" rx="3.2" fill="#fff"/></g></svg></span><span title="Autodesk Maya"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="lgM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fd1c5"/><stop offset="1" stop-color="#0b6e8a"/></linearGradient></defs><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="url(#lgM)"/><path d="M10 35V14l7 0 7 11 7-11h7v21h-6V24l-6.500 10h-3L16 24v11z" fill="#fff"/></svg></span><span title="Canva"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="lgC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00c4cc"/><stop offset=".55" stop-color="#4f6bed"/><stop offset="1" stop-color="#7d2ae8"/></linearGradient></defs><circle cx="24" cy="24" r="22.500" fill="url(#lgC)"/><text x="24" y="28.500" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="12.500" fill="#fff">Canva</text></svg></span><span title="Sketchbook"><svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="lgS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#e0245e"/></linearGradient></defs><rect x="1.5" y="1.5" width="45" height="45" rx="9" fill="url(#lgS)"/><path d="M12 36l1.800-7.200L31.500 11.100a3 3 0 0 1 4.200 0l1.200 1.200a3 3 0 0 1 0 4.200L19.200 34.200z" fill="#fff"/><path d="M12 36l1.800-7.200 5.400 5.400z" fill="#331" opacity=".55"/><path d="M29.500 13.200l5.300 5.300" stroke="#e0245e" stroke-width="2.200" stroke-linecap="round"/></svg></span></div></div><div class="abtx"><h2 class="rv">Who I Am</h2><p class="rv" style="--d:.12s">Hey, I’m <b>Abhilash Narayan,</b> a Graphic Designer and Digital Creator with 5+ years of experience in branding, illustration, digital design, hand drawing, and print media. I create impactful visuals and distinctive brand identities, blending creativity with thoughtful design.</p><nav class="abl rv" aria-label="Social profiles" style="--d:.24s"><small>Elsewhere</small><ul><li class="rv" style="--d:.3s"><a href="https://www.instagram.com/artist_at_abhilash?lqvp=cXkwcm9qNjE3b3I1" target="_blank" rel="noopener" aria-label="Instagram: artist_at_abhilash"><span class="aln"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>01</span><span class="alar" aria-hidden="true">↗</span><span class="alt">Instagram</span><span class="ald">Sketches &amp; daily process</span></a></li><li class="rv" style="--d:.4s"><a href="https://www.behance.net/abhilashnarayan1" target="_blank" rel="noopener" aria-label="Behance portfolio"><span class="aln"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5h6.2c2.6 0 4 1.2 4 3.2 0 1.3-.7 2.2-1.8 2.7 1.5.4 2.4 1.5 2.4 3.1 0 2.3-1.7 3.5-4.3 3.5H3V5zm2.4 4.7h3.3c1 0 1.6-.5 1.6-1.3S9.700 7.100 8.700 7.100H5.400v2.600zm0 5.300H9c1.200 0 1.900-.6 1.900-1.600S10.200 11.800 9 11.800H5.400V15zM15 6.600h5.500V8H15V6.600zm2.700 11.200c-2.400 0-3.900-1.500-3.900-3.800 0-2.300 1.500-3.800 3.800-3.800 2.400 0 3.700 1.500 3.700 4v.5h-5.100c.1 1 .7 1.500 1.600 1.500.7 0 1.200-.3 1.400-.8h2c-.4 1.500-1.700 2.400-3.500 2.400zm-1.600-4.600h3.100c-.1-.9-.7-1.400-1.500-1.400-.9 0-1.500.5-1.600 1.400z"/></svg>02</span><span class="alar" aria-hidden="true">↗</span><span class="alt">Behance</span><span class="ald">Full case studies</span></a></li><li class="rv" style="--d:.5s"><a href="https://www.linkedin.com/in/abhilash-narayan-5ba053345" target="_blank" rel="noopener" aria-label="LinkedIn profile"><span class="aln"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.5 8.8h3.7V20H4.5V8.8zM6.3 3.2a2.15 2.15 0 110 4.3 2.15 2.15 0 010-4.300zM10.3 8.8h3.5v1.5h.1c.5-.9 1.700-1.800 3.500-1.800 3.700 0 4.400 2.400 4.400 5.600V20h-3.700v-5.100c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V20h-3.700V8.800z"/></svg>03</span><span class="alar" aria-hidden="true">↗</span><span class="alt">LinkedIn</span><span class="ald">Experience &amp; connect</span></a></li></ul></nav></div></div></section>
<section class="tl dark" id="story"><div class="tls"><div><h2>Let's go back in time.</h2><div class="yr" id="yr">2026</div></div><div class="rail" id="rail"><i class="dot"></i></div></div></section>
<section class="rvw dark" id="reviews"><div class="hd"><h2 class="rv">Kind words<span>from happy clients.</span></h2>
<div class="sum rv" id="rvSum"><span class="stars" id="rvSt" style="display:none"></span><span class="pill" id="rvPl" style="display:none"></span><span id="rvTx">Real feedback from people I've worked with.</span></div></div>
<div class="mq" hidden><div class="mt" id="mt"></div></div>
<div class="acts"><a class="allr rv" href="#all-reviews" id="allRv">View all reviews <i>→</i></a><button type="button" class="fb" id="fbOpen" aria-haspopup="dialog" aria-controls="fbModal">Share Feedback</button></div></section>
<section class="cta dark" id="contact"><h2 class="rv">Got a project?<br><span>Let's build it together.</span></h2><p class="rv">Taking on new freelance work: branding, campaigns, illustration and digital visuals. Tell me what you're building.</p>
<div class="svl rv"><a href="mailto:thecreatorabhilash@gmail.com?subject=Branding%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20branding%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20build%20a%20strong%20and%20consistent%20identity%20for%20my%20business.%0D%0AI%27m%20looking%20for%20a%20creative%20approach%20that%20reflects%20my%20brand%27s%20personality%20and%20connects%20with%20my%20target%20audience.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20branding%20packages%2C%20process%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Branding" data-su="Branding enquiry" data-body="Hi,
I&#x27;m interested in your branding services and would love to know more about how you can help build a strong and consistent identity for my business.
I&#x27;m looking for a creative approach that reflects my brand&#x27;s personality and connects with my target audience.
Could you please share more details about your branding packages, process, and pricing?
Looking forward to hearing from you.
Best regards,">Branding</a><a href="mailto:thecreatorabhilash@gmail.com?subject=Logo%20Design%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20logo%20design%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20create%20a%20memorable%2C%20professional%20logo%20for%20my%20business.%0D%0AI%27m%20looking%20for%20a%20distinctive%20logo%20that%20reflects%20my%20brand%27s%20personality%20and%20works%20well%20across%20print%20and%20digital.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20logo%20design%20packages%2C%20process%2C%20number%20of%20revisions%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Logo Design" data-su="Logo Design enquiry" data-body="Hi,
I&#x27;m interested in your logo design services and would love to know more about how you can help create a memorable, professional logo for my business.
I&#x27;m looking for a distinctive logo that reflects my brand&#x27;s personality and works well across print and digital.
Could you please share more details about your logo design packages, process, number of revisions, and pricing?
Looking forward to hearing from you.
Best regards,">Logo Design</a><a href="mailto:thecreatorabhilash@gmail.com?subject=Illustration%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20illustration%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20bring%20my%20ideas%20to%20life%20with%20original%20artwork.%0D%0AI%27m%20looking%20for%20a%20creative%20style%20that%20reflects%20my%20brand%27s%20personality%20and%20connects%20with%20my%20target%20audience.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20illustration%20styles%2C%20process%2C%20turnaround%20time%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Illustration" data-su="Illustration enquiry" data-body="Hi,
I&#x27;m interested in your illustration services and would love to know more about how you can help bring my ideas to life with original artwork.
I&#x27;m looking for a creative style that reflects my brand&#x27;s personality and connects with my target audience.
Could you please share more details about your illustration styles, process, turnaround time, and pricing?
Looking forward to hearing from you.
Best regards,">Illustration</a><a href="mailto:thecreatorabhilash@gmail.com?subject=Infographics%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20infographic%20design%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20turn%20complex%20information%20into%20clear%2C%20engaging%20visuals.%0D%0AI%27m%20looking%20for%20a%20clean%2C%20creative%20design%20that%20makes%20my%20data%20easy%20to%20understand%20and%20share%20with%20my%20audience.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20infographic%20packages%2C%20process%2C%20turnaround%20time%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Infographics" data-su="Infographics enquiry" data-body="Hi,
I&#x27;m interested in your infographic design services and would love to know more about how you can help turn complex information into clear, engaging visuals.
I&#x27;m looking for a clean, creative design that makes my data easy to understand and share with my audience.
Could you please share more details about your infographic packages, process, turnaround time, and pricing?
Looking forward to hearing from you.
Best regards,">Infographics</a><a href="mailto:thecreatorabhilash@gmail.com?subject=Packaging%20Design%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20packaging%20design%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20my%20product%20stand%20out%20and%20tell%20its%20story.%0D%0AI%27m%20looking%20for%20a%20creative%20approach%20that%20reflects%20my%20brand%27s%20personality%20and%20appeals%20to%20my%20target%20customers.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20packaging%20design%20packages%2C%20process%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Packaging Design" data-su="Packaging Design enquiry" data-body="Hi,
I&#x27;m interested in your packaging design services and would love to know more about how you can help my product stand out and tell its story.
I&#x27;m looking for a creative approach that reflects my brand&#x27;s personality and appeals to my target customers.
Could you please share more details about your packaging design packages, process, and pricing?
Looking forward to hearing from you.
Best regards,">Packaging Design</a><a href="mailto:thecreatorabhilash@gmail.com?subject=Social%20Media%20Campaigns%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20social%20media%20campaign%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20me%20build%20a%20strong%20and%20consistent%20presence%20on%20social%20media.%0D%0AI%27m%20looking%20for%20scroll-stopping%20creatives%20that%20reflect%20my%20brand%27s%20personality%20and%20connect%20with%20my%20target%20audience.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20social%20media%20campaign%20packages%2C%20process%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Social Media Campaigns" data-su="Social Media Campaigns enquiry" data-body="Hi,
I&#x27;m interested in your social media campaign services and would love to know more about how you can help me build a strong and consistent presence on social media.
I&#x27;m looking for scroll-stopping creatives that reflect my brand&#x27;s personality and connect with my target audience.
Could you please share more details about your social media campaign packages, process, and pricing?
Looking forward to hearing from you.
Best regards,">Social Media Campaigns</a><a href="mailto:thecreatorabhilash@gmail.com?subject=Doodle%20Art%20enquiry&body=Hi%2C%0D%0AI%27m%20interested%20in%20your%20doodle%20art%20services%20and%20would%20love%20to%20know%20more%20about%20how%20you%20can%20help%20bring%20a%20playful%2C%20hand-drawn%20touch%20to%20my%20brand%20or%20project.%0D%0AI%27m%20looking%20for%20a%20creative%2C%20original%20style%20that%20reflects%20my%20personality%20and%20connects%20with%20my%20audience.%0D%0ACould%20you%20please%20share%20more%20details%20about%20your%20doodle%20art%20packages%2C%20process%2C%20and%20pricing%3F%0D%0ALooking%20forward%20to%20hearing%20from%20you.%0D%0ABest%20regards%2C" data-sv="Doodle Art" data-su="Doodle Art enquiry" data-body="Hi,
I&#x27;m interested in your doodle art services and would love to know more about how you can help bring a playful, hand-drawn touch to my brand or project.
I&#x27;m looking for a creative, original style that reflects my personality and connects with my audience.
Could you please share more details about your doodle art packages, process, and pricing?
Looking forward to hearing from you.
Best regards,">Doodle Art</a></div>
<div class="ft"><div>Contact<a href="mailto:thecreatorabhilash@gmail.com">thecreatorabhilash@gmail.com</a><a href="tel:+919072999638">+91 9072 999 638</a></div><div>© 2026 Abhilash Narayan</div></div></section>

<script>
var $=function(s){return document.querySelector(s)},root=document.documentElement;
// reveal on scroll
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
function obs(){document.querySelectorAll('.rv:not(.in)').forEach(function(n){io.observe(n)})}
// clock

// doors
/* Add works per craft: w:[{t:'Title',y:'2026',d:'Short note',img:'url or data:',link:'https://...'}] -- any number, grid wraps. Add a new craft by adding another object to S. */
var S=[{n:'Branding',c:'#2f6fd0',g:'linear-gradient(135deg,#2f6fd0,#7b4de0)',t:'Brand Identity',d:'Logos and visual systems that make a business instantly recognisable.',b:['Logo design & marks','Colour, type & guidelines','Packaging & print collateral','Brand launch kits']},
{n:'Social',c:'#e0457b',g:'linear-gradient(135deg,#ff5d8f,#ffb347)',t:'Social & Campaigns',d:'Scroll-stopping content and campaign visuals built to stay memorable.',b:['Post & carousel systems','Ad creatives','Campaign key visuals','Festival & launch graphics']},
{n:'Illustration',c:'#6fa883',g:'linear-gradient(135deg,#37d0c8,#c6ff3d)',t:'Illustration & Caricature',d:'Hand-drawn character, caricature and custom art with a personal touch.',b:['Caricature portraits','Character design','Editorial illustration','Custom digital art']},
{n:'Animation',c:'#d8742a',g:'linear-gradient(135deg,#d8742a,#8a2be2)',t:'Animation',d:'Motion and 2D/3D animation that gives ideas a pulse.',b:['Logo & social motion','2D character animation','3D modelling basics','Explainer snippets']}];
var D=$('#doors'),det=$('#det'),sc=$('#scene'),bk=$('#back');
function rd(){D.textContent='';S.forEach(function(s,i){var b=document.createElement('button');b.className='door rv';b.style.cssText='--c:'+s.c+';--d:'+(i*.12)+'s';b.setAttribute('aria-label','Open '+s.t);b.innerHTML='<span class="top"><b class="no">'+(i<9?'0':'')+(i+1)+'</b><i class="ar">↗</i></span><span class="tt">'+s.t+'</span>';
 if(s.img){b.classList.add('hasimg');b.style.setProperty('--img','url("'+String(s.img).replace(/["\\\n]/g,'')+'")')}b.onclick=function(){openDoor(s,b)};D.appendChild(b)});obs()}rd();window.__setCr=function(a){S=a;rd()};
var sn=$('#sidenav');
function cpg(s){if(!s.cov)return'';var u=String(s.cov).replace(/["'()\\\n]/g,function(c){return encodeURIComponent(c)});return'<div class="cpg" style="background-image:linear-gradient(180deg,#0000 40%,#000a),url(\''+u+'\')">'+(s.tg?'<div class="cpt">'+s.tg+'</div>':'')+'</div>'}
var curI=0,navCur=null,crPushed=0,selfBack=0,curLb=null;
function blk(s){return'<section class="cs">'+cpg(s)+'<h2>'+s.t+'</h2><p>'+s.d+'</p><ul>'+s.b.map(function(x,j){return'<li style="transition-delay:'+(.5+j*.1)+'s">'+x+'</li>'}).join('')+'</ul><div class="stack"></div></section>'}
function addCraft(s){var t=document.createElement('div');t.innerHTML=blk(s);var c=t.firstChild;c._s=s;det.appendChild(c);c.querySelector('.stack')._s=s;renderStack(s)}
function stkOf(s){var a=det.querySelectorAll('.stack');for(var i=0;i<a.length;i++)if(a[i]._s===s)return a[i];return null}
/* after the last work of a craft, the next craft continues right below it */
function more(){while(curI<S.length-1&&det.scrollTop+det.clientHeight>=det.scrollHeight-300){curI++;addCraft(S[curI])}}
function fillDet(s){det.textContent='';curI=Math.max(0,S.indexOf(s));det.scrollTop=0;addCraft(s);more()}
det.addEventListener('scroll',function(){more();var bl=det.querySelectorAll('.cs'),line=det.scrollTop+det.clientHeight*.4,v=null;
 for(var k=0;k<bl.length;k++)if(bl[k].offsetTop<=line)v=bl[k]._s;
 if(v&&v!==navCur)buildNav(v)},{passive:true});
function buildNav(cur){navCur=cur;sn.textContent='';
 var b=document.createElement('button');b.className='sb';b.type='button';b.textContent='← All crafts';b.onclick=function(){bk.onclick()};sn.appendChild(b);
 var l=document.createElement('div');l.className='sl';l.textContent='Crafts';sn.appendChild(l);
 S.forEach(function(x,i){var c=document.createElement('button');c.type='button';c.className='si'+(x===cur?' on':'');c.style.setProperty('--c',x.c);
  c.innerHTML='<b>'+(i<9?'0':'')+(i+1)+'</b><span>'+(x.n&&x.n.length<18?x.n:x.t)+'</span>';c.setAttribute('aria-label','Open '+x.t);if(x===cur)c.setAttribute('aria-current','true');
  c.onclick=function(){if(x===cur)return;fillDet(x);buildNav(x)};sn.appendChild(c)});
 var on=sn.querySelector('.si.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest',inline:'center'})}
function openDoor(s,el){var r=el.getBoundingClientRect(),h=sc.getBoundingClientRect();
 sc.style.transformOrigin=(r.left+r.width/2-h.left)+'px '+(r.top+r.height/2-h.top)+'px';sc.classList.add('zoom');
 fillDet(s);buildNav(s);
 if(!crPushed){try{history.pushState({k:'cr'},'');crPushed=1}catch(e){}}
 setTimeout(function(){det.classList.add('open');bk.classList.add('show');sn.classList.add('show');document.body.style.overflow='hidden'},650)}

// ---- admin CRUD (owner/editors only; works saved in works.json) ----
var W={},ADMIN=false,CL=window.claude;
fetch('works.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():{}}).then(function(j){W=j||{}}).catch(function(){});
fetch('site.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j)return;
  if(j.timeline&&j.timeline.length&&window.__setTl)window.__setTl(j.timeline);
 if(Array.isArray(j.crafts)&&window.__setCr)window.__setCr(j.crafts)}).catch(function(){});
function chk(){var b=$('#admBtn');return(CL&&CL.use?CL.use('user').then(function(u){return u&&u.canEdit()}):Promise.resolve(false)).then(function(v){ADMIN=!!v;root.classList.toggle('own',ADMIN);return ADMIN}).catch(function(){return false})}
chk();
function save(){var SD={reviews:window.REVIEWS,timeline:E,crafts:S};if(!(CL&&CL.use))return saveSA(SD);return CL.use('artifact').then(function(a){return a.publish({'works.json':JSON.stringify(W),'site.json':JSON.stringify(SD)})})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function wkView(s,list,k){var o=el('div','wlb'),bx=el('div','wlbx'),x=el('button','wlbc','\u00d7'),bb=el('button','wlbb','\u2190 Back'),pv=el('div','wlbp'),inf=el('div','wlbi'),pr=el('button','wla wlp','\u2039'),nx=el('button','wla wln','\u203a');
 [x,bb,pr,nx].forEach(function(n){n.type='button'});var fs=el('button','wlbc wlbf','\u2922');fs.type='button';fs.setAttribute('aria-label','Full screen');x.setAttribute('aria-label','Close');bb.setAttribute('aria-label','Back to all works');pr.setAttribute('aria-label','Previous work');nx.setAttribute('aria-label','Next work');
 function paint(){var w=list[k]||{};pv.textContent='';pv.style.setProperty('--g',s.g);if(w.img)pv.appendChild(WK.media(w,1));else pv.textContent=s.n;
  inf.textContent='';inf.appendChild(el('small',0,(w.y||'Case 0'+(k+1))+'  \u00b7  '+(k+1)+' / '+list.length));inf.appendChild(el('h3',0,w.t||'Sample project '+(k+1)));inf.appendChild(el('p',0,w.d||'Replace with your own work: image, year and link.'));
  if(w.link){var a=el('a','wlbl','Open project \u2197');a.href=w.link;a.target='_blank';a.rel='noopener';inf.appendChild(a)}
  pr.hidden=k<=0;nx.hidden=k>=list.length-1;bx.scrollTop=0}
 function go(d){var n=k+d;if(n<0||n>=list.length)return;k=n;paint()}
 bx.appendChild(bb);bx.appendChild(x);if(o.requestFullscreen||o.webkitRequestFullscreen)bx.appendChild(fs);bx.appendChild(pv);bx.appendChild(inf);o.appendChild(bx);o.appendChild(pr);o.appendChild(nx);
 o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);paint();
 var prev=document.activeElement,pushed=0;try{history.pushState({k:'lb'},'');pushed=1}catch(e){}
 function cl(fromPop){if(o._c)return;o._c=1;document.removeEventListener('keydown',kd,true);if(curLb===cl)curLb=null;try{if(document.fullscreenElement)document.exitFullscreen()}catch(_){}o.classList.remove('on');setTimeout(function(){o.remove()},300);if(prev&&prev.focus)prev.focus();
  if(pushed&&fromPop!==true){selfBack=1;try{history.back()}catch(e){selfBack=0}}pushed=0}
 function kd(e){if(e.key==='Escape'){e.stopPropagation();cl()}else if(/^(VIDEO|AUDIO|IFRAME)$/.test((document.activeElement||{}).tagName)){return}else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)}
 curLb=cl;document.addEventListener('keydown',kd,true);
 fs.onclick=function(){var d=document;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else(o.requestFullscreen||o.webkitRequestFullscreen).call(o)};x.onclick=function(){cl()};bb.onclick=function(){cl()};pr.onclick=function(){go(-1)};nx.onclick=function(){go(1)};o.onclick=function(e){if(e.target===o)cl()};
 /* side gestures: swipe left/right = next/previous work, swipe down = close */
 var g=null;o.addEventListener('touchstart',function(e){e.stopPropagation();g=e.touches.length===1&&!(e.target.closest&&e.target.closest('video,audio,iframe'))?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
 o.addEventListener('touchend',function(e){e.stopPropagation();if(!g)return;var t=e.changedTouches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;g=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){go(dx<0?1:-1)}else if(dy>90&&dy>Math.abs(dx)*1.3&&bx.scrollTop<=0)cl()},{passive:true});
 requestAnimationFrame(function(){o.classList.add('on');bb.focus()})}
function renderStack(s){var st=stkOf(s);if(!st)return;st.textContent='';var list=W[s.n]||[],real=list.length>0;if(!real&&!ADMIN)list=[{},{},{},{},{},{}];
 list.forEach(function(w,k){var c=el('article','wk');
  if(1){c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label','Open '+(w.t||'Sample project '+(k+1)));
   c.onclick=function(ev){if(ev.target.closest('.ctl'))return;wkView(s,list,k)};
   c.onkeydown=function(ev){if((ev.key==='Enter'||ev.key===' ')&&!ev.target.closest('.ctl')){ev.preventDefault();wkView(s,list,k)}}}
  var pv=el('div','pv',w.img?null:s.n);pv.style.setProperty('--g',s.g);if(w.img)pv.appendChild(WK.media(w,0));
  var b=el('div','inf');b.appendChild(el('small',0,w.y||'Case 0'+(k+1)));b.appendChild(el('h3',0,w.t||'Sample project '+(k+1)));b.appendChild(el('p',0,w.d||'Replace with your own work: image, year and link.'));
  c.appendChild(pv);c.appendChild(b);
  if(ADMIN&&real){var ct=el('div','ctl'),e=el('button',0,'Edit'),d=el('button',0,'Delete');e.onclick=function(ev){ev.preventDefault();form(s,k)};
   d.onclick=function(ev){ev.preventDefault();if(d.dataset.s){W[s.n].splice(k,1);save().then(function(){renderStack(s)})}else{d.dataset.s=1;d.textContent='Sure?';setTimeout(function(){d.dataset.s='';d.textContent='Delete'},3000)}};
   ct.appendChild(e);ct.appendChild(d);b.appendChild(ct)}
  st.appendChild(c)});
 if(ADMIN){var a=el('button','wk add','+ Add work');a.onclick=function(){form(s,-1)};st.appendChild(a)}}
/* lossless PDF compression before upload: keeps the original if anything fails or nothing is saved */
function shrink(file){if(!/\.pdf$/i.test(file.name)&&file.type!=='application/pdf')return Promise.resolve(file);
 var lib=window.PDFLib?Promise.resolve():new Promise(function(res,rej){var x=document.createElement('script');x.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';x.onload=res;x.onerror=rej;document.head.appendChild(x)});
 return lib.then(function(){return file.arrayBuffer()}).then(function(buf){return PDFLib.PDFDocument.load(buf,{updateMetadata:false})}).then(function(d){return d.save({useObjectStreams:true})})
 .then(function(out){return out.length<file.size?new File([out],file.name,{type:'application/pdf'}):file}).catch(function(e){console.warn('PDF not compressed:',e);return file})}
function form(s,k,cb){var cur=k>=0?W[s.n][k]:{},m=el('div','mdl'),f=el('div','fm'),F={};f.appendChild(el('h3',0,k>=0?'Edit work':'Add work to '+s.t));
 [['t','Title'],['y','Year / tag'],['d','Short note'],['link','Link (optional, https://)']].forEach(function(p){var l=el('label',0,p[1]),i=el('input');i.value=cur[p[0]]||'';F[p[0]]=i;l.appendChild(i);f.appendChild(l)});
 var l=el('label',0,'File (image, video, PDF or any file)'),fi=el('input');fi.type='file';l.appendChild(fi);f.appendChild(l);
 var msg=el('p','msg'),r=el('div','row'),sv=el('button','pri','Save'),cn=el('button',0,'Cancel');cn.onclick=function(){m.remove()};
 sv.onclick=function(){sv.disabled=true;msg.textContent='Saving…';var lk=F.link.value.trim();if(lk&&!/^https?:\/\//.test(lk))lk='';
  var go=function(img,fo){var w={t:F.t.value.trim(),y:F.y.value.trim(),d:F.d.value.trim(),link:lk,img:img||cur.img||''};if(fo){w.ft=fo.type||'';w.fn=fo.name||''}else{if(cur.ft)w.ft=cur.ft;if(cur.fn)w.fn=cur.fn}W[s.n]=W[s.n]||[];if(k>=0)W[s.n][k]=w;else W[s.n].push(w);var mk1=w.img&&WK.kind(w)==='pdf'?(w.img===cur.img&&cur.pv?Promise.resolve(cur.pv):WK.poster(w.img).then(upl).then(function(r){return r.url}).catch(function(e){console.error('Preview image failed:',e);return''})):Promise.resolve('');
   return mk1.then(function(pv){if(pv)w.pv=pv;return save()}).then(function(){m.remove();if(cb)cb();else if(stkOf(s))renderStack(s)})};
  (fi.files[0]?shrink(fi.files[0]).then(upl).then(function(u){return go(u.url,u)}):go()).catch(function(){sv.disabled=false;msg.textContent=ERR})};
 r.appendChild(sv);r.appendChild(cn);f.appendChild(msg);f.appendChild(r);m.appendChild(f);document.body.appendChild(m)}

function loginCL(){var m=el('div','mdl'),f=el('div','fm');f.appendChild(el('h3',0,'Admin login'));
 f.appendChild(el('p','msg','Admin access is tied to the page owner\'s (or an invited editor\'s) claude.ai account. Open this page while signed in to that account, then press Sign in.'));
 var msg=el('p','msg'),r=el('div','row'),b=el('button','pri','Sign in as admin'),c=el('button',0,'Cancel');c.onclick=function(){m.remove()};
 b.onclick=function(){msg.textContent='Checking…';chk().then(function(ok){if(ok){m.remove();dash()}else msg.textContent='This account is not an admin of this page. Sign in to the owner account on claude.ai and reopen the link.'})};
 r.appendChild(b);r.appendChild(c);f.appendChild(msg);f.appendChild(r);m.appendChild(f);document.body.appendChild(m)}
function dash(cat){cat=cat||0;root.classList.add('own');var o=$('#dsh');if(!o){o=el('div','dsh');o.id='dsh';document.body.appendChild(o)}o.textContent='';
 var top=el('div','dt'),x=el('button',0,'Close'),so=el('button',0,'Sign out');top.appendChild(el('h2',0,'Admin dashboard'));
 x.onclick=function(){o.remove()};so.onclick=function(){ADMIN=false;root.classList.remove('own');o.remove();var st=det.querySelector('.stack');if(st)bk.onclick()};if(!(CL&&CL.use)){var ex=el('button',0,'Export files');ex.onclick=function(){dl('works.json',JSON.stringify(W));dl('site.json',JSON.stringify({reviews:window.REVIEWS,timeline:E,crafts:S}))};top.appendChild(ex)}top.appendChild(so);top.appendChild(x);o.appendChild(top);
 var tabs=el('div','tabs');S.forEach(function(c,i){var t=el('button',i===cat?'on':'',c.t+' ('+(W[c.n]||[]).length+')');t.onclick=function(){dash(i)};tabs.appendChild(t)});
 [['e','Experience ('+E.length+')'],['c','Crafts ('+S.length+')']].forEach(function(q){var t=el('button',cat===q[0]?'on':'',q[1]);t.onclick=function(){dash(q[0])};tabs.appendChild(t)});o.appendChild(tabs);
 if(typeof cat==='string')return dashX(o,cat);var c=S[cat],list=W[c.n]||[],add=el('button','pri','+ Add work');add.onclick=function(){form(c,-1,function(){dash(cat)})};o.appendChild(add);
 if(!list.length)o.appendChild(el('p','msg','No works yet in this craft. Add the first one.'));
 list.forEach(function(w,k){var row=el('div','drow'),th=el('div','th');if(w.img)th.appendChild(WK.media(w,0));row.appendChild(th);
  var tx=el('div','tx');tx.appendChild(el('b',0,w.t||'Untitled'));tx.appendChild(el('small',0,w.y||''));row.appendChild(tx);
  var e=el('button',0,'Edit'),d=el('button',0,'Delete');e.onclick=function(){form(c,k,function(){dash(cat)})};
  d.onclick=function(){if(d.dataset.s){W[c.n].splice(k,1);save().then(function(){dash(cat)})}else{d.dataset.s=1;d.textContent='Sure?';setTimeout(function(){d.dataset.s='';d.textContent='Delete'},3000)}};
  row.appendChild(e);row.appendChild(d);o.appendChild(row)})}

function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function un(x){return String(x==null?'':x).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')}
function applyX(isR){if(isR){if(window.__setRv)window.__setRv(window.REVIEWS)}else window.__setTl(E)}
function dashX(o,cat){if(cat==='c')return dashC(o);var isR=cat==='r',arr=isR?window.REVIEWS:E,add=el('button','pri','+ Add '+(isR?'review':'experience'));
 add.onclick=function(){xf(isR,-1,function(){dash(cat)})};o.appendChild(add);
 if(!isR)o.appendChild(el('p','msg','Newest first. Use the arrows to reorder. The year drives the big counter while scrolling.'));
 else o.appendChild(el('p','msg','The homepage strip shows the first 8 reviews.'));
 var err=el('p','msg');o.appendChild(err);
 arr.forEach(function(x,k){var row=el('div','drow'),tx=el('div','tx');
  tx.appendChild(el('b',0,un(isR?x.n:x[2])));tx.appendChild(el('small',0,un(isR?x.r:x[3]+' · '+x[1])));row.appendChild(tx);
  [['↑',-1],['↓',1]].forEach(function(m){var b=el('button',0,m[0]);b.onclick=function(){var j=k+m[1];if(j<0||j>=arr.length)return;var t=arr[k];arr[k]=arr[j];arr[j]=t;save().then(function(){applyX(isR);dash(cat)}).catch(function(){err.textContent=ERR})};row.appendChild(b)});
  var e=el('button',0,'Edit'),d=el('button',0,'Delete');e.onclick=function(){xf(isR,k,function(){dash(cat)})};
  d.onclick=function(){if(d.dataset.s){arr.splice(k,1);save().then(function(){applyX(isR);dash(cat)}).catch(function(){err.textContent=ERR})}else{d.dataset.s=1;d.textContent='Sure?';setTimeout(function(){d.dataset.s='';d.textContent='Delete'},3000)}};
  row.appendChild(e);row.appendChild(d);o.appendChild(row)})}
function xf(isR,k,cb){var arr=isR?window.REVIEWS:E,cur=k>=0?arr[k]:null,m=el('div','mdl'),f=el('div','fm'),F={};f.appendChild(el('h3',0,(k>=0?'Edit ':'Add ')+(isR?'review':'experience')));
 var fs=isR?[['q','Review text','ta',cur&&cur.q],['n','Client name','',cur&&cur.n],['r','Role · Company','',cur&&cur.r],['c','Accent colour','color',cur&&cur.c||'#2f6fd0']]
 :[['l','Period (e.g. 2025 – Present)','',cur&&cur[1]],['y','Year (4 digits)','',cur&&cur[0]],['r','Role','',cur&&cur[2]],['c','Company','',cur&&cur[3]],['b','Bullet points (one per line)','ta',cur&&cur[4].map(un).join('\n')]];
 fs.forEach(function(p){var l=el('label',0,p[1]),i=p[2]==='ta'?el('textarea'):el('input');if(p[2]==='color')i.type='color';i.value=un(p[3]);F[p[0]]=i;l.appendChild(i);f.appendChild(l)});
 var msg=el('p','msg'),r=el('div','row'),sv=el('button','pri','Save'),cn=el('button',0,'Cancel');cn.onclick=function(){m.remove()};
 sv.onclick=function(){var v={},o;for(var q in F)v[q]=esc(F[q].value.trim());
  if(isR){if(!v.q||!v.n){msg.textContent='Review text and name are required.';return}o={q:v.q,n:v.n,r:v.r,c:F.c.value}}
  else{if(!/^\d{4}$/.test(v.y)||!v.r){msg.textContent='Enter a 4-digit year and a role.';return}o=[v.y,v.l||v.y,v.r,v.c,F.b.value.split('\n').map(function(x){return esc(x.trim())}).filter(Boolean)]}
  if(k>=0)arr[k]=o;else if(isR)arr.push(o);else arr.unshift(o);
  sv.disabled=true;msg.textContent='Saving…';
  save().then(function(){m.remove();applyX(isR);cb()}).catch(function(){sv.disabled=false;msg.textContent=ERR})};
 r.appendChild(sv);r.appendChild(cn);f.appendChild(msg);f.appendChild(r);m.appendChild(f);document.body.appendChild(m)}
var V=null,ERR=(CL&&CL.use)?'Could not save. Open the page signed in as the owner.':'Could not save. Check the GitHub repo, branch and token.';
function dl(n,t){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=n;a.click()}
function upl(file){var meta=function(u){return{url:typeof u==='string'?u:u.url,name:file.name,type:file.type||'application/octet-stream'}};
 if(CL&&CL.use)return CL.use('assets').then(function(A){return A.upload(file)}).then(meta);
 /* original bytes, no resizing or re-encoding: no quality loss, any file type and size */
 var inl=function(){return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){res(meta(fr.result))};fr.onerror=rej;fr.readAsDataURL(file)})};
 if(!/^https?:$/.test(location.protocol))return inl();
 var ex=(file.name.split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,10),bn=file.name.replace(/\.[^.]*$/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'file';
 /* try R2 first (no per-file limit); fall back to inline data if the upload route is unavailable */
 return fetch('/api/admin/r2',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-Admin':'1'},body:JSON.stringify({name:bn+(ex?'.'+ex:''),type:file.type||'application/octet-stream'})})
 .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(s){return fetch(s.uploadUrl,{method:'PUT',headers:{'Content-Type':file.type||'application/octet-stream'},body:file}).then(function(r){if(!r.ok)throw 0;return meta(s.url)})})
 .catch(function(){return inl()})}
function gh(path,txt){var u='https://api.github.com/repos/'+V.repo+'/contents/'+path,h={Authorization:'Bearer '+V.tk,Accept:'application/vnd.github+json'};
 return fetch(u+'?ref='+encodeURIComponent(V.br||'main'),{headers:h}).then(function(r){return r.ok?r.json():{}}).then(function(j){
  return new Promise(function(res){var fr=new FileReader();fr.onload=function(){res(fr.result.split(',')[1])};fr.readAsDataURL(new Blob([txt]))}).then(function(b){
   var body={message:'Update '+path+' from admin',content:b,branch:V.br||'main'};if(j.sha)body.sha=j.sha;
   return fetch(u,{method:'PUT',headers:h,body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw new Error(r.status)})})})}
function saveSA(SD){if(V&&V.repo&&V.tk)return gh('works.json',JSON.stringify(W)).then(function(){return gh('site.json',JSON.stringify(SD))});return Promise.resolve()}
function b64(a){var t='';new Uint8Array(a).forEach(function(c){t+=String.fromCharCode(c)});return btoa(t)}
function ub(t){return Uint8Array.from(atob(t),function(c){return c.charCodeAt(0)})}
function kd(pw,salt){return crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',salt:salt,iterations:250000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})}
function login(){if(CL&&CL.use)return loginCL();location.href='admin.html';return;
 var vt=null;try{vt=JSON.parse(localStorage.getItem('anv'))}catch(e){}
 var m=el('div','mdl'),f=el('div','fm'),F={},msg=el('p','msg');f.appendChild(el('h3',0,vt?'Admin login':'Set up admin'));
 if(!vt)f.appendChild(el('p','msg','Saving to your site needs a GitHub repo and a fine-grained token (Contents: read and write, this repo only). Leave them empty to use Export files instead. The token is encrypted with your password and kept only in this browser.'));
 (vt?[['pw','Password','password']]:[['repo','GitHub repo (owner/name), optional','text'],['br','Branch','text'],['tk','GitHub token, optional','password'],['pw','Choose a password (8+ characters)','password'],['pw2','Repeat password','password']]).forEach(function(q){var l=el('label',0,q[1]),i=el('input');i.type=q[2];if(q[0]==='br')i.value='main';F[q[0]]=i;l.appendChild(i);f.appendChild(l)});
 var r=el('div','row'),go=el('button','pri',vt?'Sign in':'Save & sign in'),cn=el('button',0,'Cancel');cn.onclick=function(){m.remove()};
 function ok(){ADMIN=true;m.remove();dash()}
 go.onclick=function(){if(!(window.crypto&&crypto.subtle)){msg.textContent='This browser needs https to use admin.';return}msg.textContent='Checking…';
  if(vt){kd(F.pw.value,ub(vt.s)).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:ub(vt.iv)},k,ub(vt.d))}).then(function(b){V=JSON.parse(new TextDecoder().decode(b));ok()}).catch(function(){msg.textContent='Wrong password.'});return}
  if(F.pw.value.length<8||F.pw.value!==F.pw2.value){msg.textContent='Use 8+ characters and repeat it exactly.';return}
  var d={repo:F.repo.value.trim(),br:F.br.value.trim()||'main',tk:F.tk.value.trim()},s=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  kd(F.pw.value,s).then(function(k){return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},k,new TextEncoder().encode(JSON.stringify(d)))}).then(function(b){localStorage.setItem('anv',JSON.stringify({s:b64(s),iv:b64(iv),d:b64(b)}));V=d;ok()}).catch(function(){msg.textContent='Could not set up.'})};
 r.appendChild(go);r.appendChild(cn);if(vt){var rs=el('button',0,'Reset');rs.onclick=function(){if(confirm('Remove the saved password and token from this browser?')){localStorage.removeItem('anv');m.remove();login()}};r.appendChild(rs)}
 f.appendChild(msg);f.appendChild(r);m.appendChild(f);document.body.appendChild(m);(F.pw).focus()}
function hx(g){return(String(g||'').match(/#[0-9a-fA-F]{6}/g)||[])}
function dashC(o){var add=el('button','pri','+ Add craft'),err=el('p','msg');add.onclick=function(){xc(-1,function(){dash('c')})};o.appendChild(add);
 o.appendChild(el('p','msg','These are the boxes in "Magic happens inside every craft". Deleting a craft also deletes its works.'));o.appendChild(err);
 var bad=function(){err.textContent=ERR};
 S.forEach(function(c,k){var row=el('div','drow'),tx=el('div','tx');tx.appendChild(el('b',0,un(c.t)));tx.appendChild(el('small',0,c.n+' · '+(W[c.n]||[]).length+' works'));row.appendChild(tx);
  [['↑',-1],['↓',1]].forEach(function(m){var b=el('button',0,m[0]);b.onclick=function(){var j=k+m[1];if(j<0||j>=S.length)return;var t=S[k];S[k]=S[j];S[j]=t;save().then(function(){window.__setCr(S);dash('c')}).catch(bad)};row.appendChild(b)});
  var e=el('button',0,'Edit'),d=el('button',0,'Delete');e.onclick=function(){xc(k,function(){dash('c')})};
  d.onclick=function(){if(d.dataset.s){S.splice(k,1);delete W[c.n];save().then(function(){window.__setCr(S);dash('c')}).catch(bad)}else{d.dataset.s=1;d.textContent='Sure?';setTimeout(function(){d.dataset.s='';d.textContent='Delete'},3000)}};
  row.appendChild(e);row.appendChild(d);o.appendChild(row)})}
function xc(k,cb){var cur=k>=0?S[k]:null,hs=cur?hx(cur.g):[],m=el('div','mdl'),f=el('div','fm'),F={};f.appendChild(el('h3',0,k>=0?'Edit craft':'Add craft'));
 [['n','Short name (e.g. Photography)','',cur&&cur.n],['t','Box title','',cur&&cur.t],['d','Description','ta',cur&&cur.d],['tg','Cover tagline (short line on the craft page banner)','',cur&&cur.tg],['b','Bullet points (one per line)','ta',cur&&cur.b.map(un).join('\n')],
  ['c','Accent colour','color',cur&&cur.c||'#2f6fd0'],['g1','Gradient start','color',hs[0]||'#2f6fd0'],['g2','Gradient end','color',hs[1]||'#7b4de0']].forEach(function(p){
  var l=el('label',0,p[1]),i=p[2]==='ta'?el('textarea'):el('input');if(p[2]==='color')i.type='color';i.value=un(p[3]);F[p[0]]=i;l.appendChild(i);f.appendChild(l)});
 var mkI=function(lab,key){var l=el('label',0,lab),inp=el('input'),rm=null;inp.type='file';inp.accept='image/*';l.appendChild(inp);
  if(cur&&cur[key]){var pv=el('img','cvp');pv.src=cur[key];pv.alt='';l.appendChild(pv);var rr=el('span','cvr');rm=el('input');rm.type='checkbox';rr.appendChild(rm);rr.appendChild(document.createTextNode('Remove current image'));l.appendChild(rr);inp.onchange=function(){if(inp.files[0])rm.checked=false}}
  f.appendChild(l);return{get:function(){return inp.files[0]?upl(inp.files[0]).then(function(u){return u.url}):Promise.resolve(rm&&rm.checked?'':(cur&&cur[key])||'')}}};
 var IB=mkI('Box image (shown on the home page box)','img'),IC=mkI('Cover page image (banner at top of the craft page)','cov');
 var msg=el('p','msg'),r=el('div','row'),sv=el('button','pri','Save'),cn=el('button',0,'Cancel');cn.onclick=function(){m.remove()};
 sv.onclick=function(){var n=F.n.value.trim(),t=F.t.value.trim();if(!n||!t){msg.textContent='Name and box title are required.';return}
  if(S.some(function(x,i){return i!==k&&x.n.toLowerCase()===n.toLowerCase()})){msg.textContent='Another craft already uses that name.';return}
  var o={n:n,c:F.c.value,g:'linear-gradient(135deg,'+F.g1.value+','+F.g2.value+')',t:esc(t),d:esc(F.d.value.trim()),b:F.b.value.split('\n').map(function(x){return esc(x.trim())}).filter(Boolean)};
  var fin=function(img,cov){o.img=img||'';o.cov=cov||'';o.tg=esc(F.tg.value.trim());var old=cur&&cur.n;if(k>=0)S[k]=o;else S.push(o);if(old&&old!==n&&W[old]){W[n]=W[old];delete W[old]}
   return save().then(function(){m.remove();window.__setCr(S);cb()})};
  sv.disabled=true;msg.textContent='Saving…';
  IB.get().then(function(a){return IC.get().then(function(b){return fin(a,b)})}).catch(function(){sv.disabled=false;msg.textContent=ERR})};
 r.appendChild(sv);r.appendChild(cn);f.appendChild(msg);f.appendChild(r);m.appendChild(f);document.body.appendChild(m)}
function route(){}
route();addEventListener('hashchange',route);
function closeCraft(fromPop){det.classList.remove('open');bk.classList.remove('show');var _sn=document.getElementById('sidenav');if(_sn)_sn.classList.remove('show');document.body.style.overflow='';sc.classList.remove('zoom');
 if(crPushed&&fromPop!==true){crPushed=0;selfBack=1;try{history.back()}catch(e){selfBack=0}}else crPushed=0}
bk.onclick=function(){closeCraft(false)};
/* phone / browser Back button: close the work view first, then the craft, instead of jumping to the top of the site */
addEventListener('popstate',function(){
 if(selfBack){selfBack=0;window.__rvBack=1;return}
 if(curLb){var f=curLb;curLb=null;f(true);window.__rvBack=1;return}
 if(det.classList.contains('open')){closeCraft(true);window.__rvBack=1}});
// timeline
var E=[['2025','2025 – Present','Senior Graphic Designer','Just Hustle India',['Lead Branding and Digital Design Projects for Clients Across Multiple Industries.','Create Engaging Social Media Creatives, Marketing Materials, and Digital Assets.']],
['2024','2024 – 2025','Brand Development Associate','Turtle Helmets',['Led the Design Team in Developing Brand-Aligned Visual Assets and Campaigns.','Created Branding, Promotional Materials, and Digital Marketing Creatives.']],
['2023','2023','Brand Development Associate','GetMyAdmission.com',['Designed Branding Assets, Marketing Collateral, and Social Media Creatives.','Managed Social Media Content and Developed Promotional Campaigns.']],
['2022','2022 – 2023','Graphic Design & Art Instructor','Image Creative Education',['Taught Graphic Design Principles, Creative Software, and Visual Communication.','Guided Students Through Practical Projects and Portfolio Development.']],
['2021','2021 – 2022','Pre-Production Faculty Intern','Reliance Education',['Assisted in Teaching Adobe Photoshop, Illustrator, Drawing, and Graphic Design Fundamentals.','Supported Practical Sessions, Student Mentoring, and Portfolio Development.']]];
var rail=$('#rail'),tl=$('#story'),yr=$('#yr'),cur=2026,raf;
rail.insertAdjacentHTML('beforeend',E.map(function(e,k){return'<div class="ent" style="--k:'+k+'"><small>'+e[1]+'</small><h3>'+e[2]+'</h3><div class="co">'+e[3]+'</div><ul class="pts">'+e[4].map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div>'}).join(''));
var ents=rail.querySelectorAll('.ent'),last=-1;
/* the dot points at the role being shown: it sits on that role's date line and moves down the rail, role by role */
function lay(){var rh=rail.clientHeight,mh=0,i=Math.max(0,last);ents.forEach(function(n){mh=Math.max(mh,n.offsetHeight)});
 var free=Math.max(0,rh-mh),off=E.length>1?free*i/(E.length-1):0,sm=ents[0]&&ents[0].querySelector('small'),dt=off+(sm?(sm.getBoundingClientRect().top-ents[0].getBoundingClientRect().top+sm.getBoundingClientRect().height/2-5.5):6);
 rail.style.setProperty('--str',Math.round(mh*1.1+8)+'px');rail.style.setProperty('--off',Math.round(off)+'px');rail.style.setProperty('--dt',dt.toFixed(1)+'px')}
function go(to){cancelAnimationFrame(raf);var from=cur,t0=performance.now();(function f(n){var p=Math.min(1,(n-t0)/450),e=1-Math.pow(1-p,3);cur=Math.round(from+(to-from)*e);yr.textContent=cur;if(p<1)raf=requestAnimationFrame(f)})(t0)}
function onS(){var r=tl.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight*tlf()))),i=Math.round(p*(E.length-1));rail.style.setProperty('--p',p);
 if(i!==last){last=i;lay();rail.style.setProperty('--a',i);ents.forEach(function(n,k){n.classList.toggle('on',k===i)});go(+E[i][0])}}
function aout(){var ab=document.querySelector('.abt'),c=ab&&ab.firstElementChild;if(!c)return;var RMa=matchMedia('(prefers-reduced-motion: reduce)').matches,r=ab.getBoundingClientRect(),q=Math.max(0,Math.min(1,(r.bottom-innerHeight*.1)/(innerHeight*.5)));q=q*q*(3-2*q);
 var e=RMa?1:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.75)));e=e*e*(3-2*e);
 c.style.opacity=((.2+.8*q)*(.1+.9*e)).toFixed(3);c.style.transform='translate3d(0,'+(((q-1)*34)+(1-e)*70).toFixed(1)+'px,0) scale('+(.97+.03*e).toFixed(3)+')';
 var w=document.getElementById('work');if(w){var p=RMa?0:Math.max(0,Math.min(1,(innerHeight*.95-r.top)/(innerHeight*.95)));w.style.setProperty('--wo',(p*p*.85).toFixed(3))}}
function tin(){var r=tl.getBoundingClientRect(),q=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.7)));q=q*q*(3-2*q);tl.style.setProperty('--ti',q.toFixed(3));
 var rv=document.getElementById('reviews'),x=1;if(rv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){x=Math.max(0,Math.min(1,(rv.getBoundingClientRect().top-innerHeight*.2)/(innerHeight*.7)));x=x*x*(3-2*x)}tl.style.setProperty('--to',x.toFixed(3))}
var tk=0;addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;onS();tin();aout()})},{passive:true});onS();tin();aout();
function tlf(){return (innerWidth<=760&&innerHeight>=700)?.7:.8} /* phones: shorter pinned panel = less empty space after the last year */
function th(){tl.style.height='calc('+Math.round(tlf()*100)+'vh + '+Math.max(1,E.length-1)*45+'vh)'}th();addEventListener('resize',function(){th();lay();onS()});addEventListener('load',lay);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(lay);window.__setTl=function(a){E=a;th();[].slice.call(rail.querySelectorAll('.ent')).forEach(function(n){n.remove()});
 rail.insertAdjacentHTML('beforeend',E.map(function(e,k){return'<div class="ent" style="--k:'+k+'"><small>'+e[1]+'</small><h3>'+e[2]+'</h3><div class="co">'+e[3]+'</div><ul class="pts">'+e[4].map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div>'}).join(''));
 ents=rail.querySelectorAll('.ent');last=-1;onS()};

// ---- reviews (data lives in reviews.js; fallback below keeps the strip working if that file is missing) ----
window.REVIEWS=[];
window.reviewCard=function(x){var e=function(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})},
 i=String(x.n||'?').split(' ').map(function(w){return w[0]}).join('').slice(0,2).toUpperCase(),n=Math.max(1,Math.min(5,x.s||5));
 return'<figure class="rc" style="--c:'+e(x.c)+'"><div><span class="stars">'+new Array(n+1).join('\u2605')+'</span><q>'+e(x.q)+'</q></div><figcaption class="who"><span class="av">'+e(i)+'</span><span><b>'+e(x.n)+'</b><small>'+e(x.r)+'</small></span></figcaption></figure>'};
(function(){var mq=$('.mq'),t=$('#mt'),L=window.REVIEWS.slice(0,8);if(!mq||!t)return;
 var B=[];function mk(){B=L.slice();var fl=L.length<4,one=B.map(window.reviewCard).join('');t.innerHTML=fl?one:one+one;mq.classList.toggle('fl',fl);if(fl)mq.scrollLeft=0;[].slice.call(t.children).slice(L.length).forEach(function(n){n.setAttribute('aria-hidden','true')})}mk();window.__setRv=function(a){L=a.slice(0,8);mk()};
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,SPEED=40,acc=0,lastSet=0,holdUntil=0,hover=false,down=false,dx0=0,sl0=0,last=performance.now();
 function half(){return t.children[B.length]?t.children[B.length].offsetLeft-t.children[0].offsetLeft:0}
 function hold(ms){holdUntil=performance.now()+ms}
 mq.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});
 mq.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hover=false});
 mq.addEventListener('focusin',function(){hold(4000)});
 mq.addEventListener('touchstart',function(){hold(3000)},{passive:true});
 mq.addEventListener('touchend',function(){hold(2000)},{passive:true});
 mq.addEventListener('wheel',function(){hold(2000)},{passive:true});
 mq.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;dx0=e.clientX;sl0=mq.scrollLeft;mq.classList.add('drag');try{mq.setPointerCapture(e.pointerId)}catch(_){}});
 mq.addEventListener('pointermove',function(e){if(!down)return;mq.scrollLeft=sl0-(e.clientX-dx0)});
 function up(){if(!down)return;down=false;mq.classList.remove('drag');hold(1500)}
 mq.addEventListener('pointerup',up);mq.addEventListener('pointercancel',up);
 var mvis=!window.IntersectionObserver,run=0;function f(now){if(!mvis){run=0;return}var dt=Math.min(.05,(now-last)/1000);last=now;var h=half();
  if(h){
   if(Math.abs(mq.scrollLeft-lastSet)>1)acc=mq.scrollLeft;           // user/arrow moved it
   if(!RM&&!hover&&!down&&now>holdUntil)acc+=SPEED*dt;
   if(acc>=h)acc-=h;else if(acc<0)acc+=h;                           // seamless loop
   if(Math.abs(acc-mq.scrollLeft)>.01){mq.scrollLeft=acc}
   lastSet=mq.scrollLeft}
  requestAnimationFrame(f)}
  if(window.IntersectionObserver)new IntersectionObserver(function(e){mvis=e[0].isIntersecting;if(mvis&&!run){run=1;last=performance.now();requestAnimationFrame(f)}}).observe(mq);else{run=1;requestAnimationFrame(f)}
})();
// ---- creative layer ----

document.querySelectorAll('.tog').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.22+'px,'+(e.clientY-r.top-r.height/2)*.3+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
addEventListener('scroll',function(){root.style.setProperty('--sp',scrollY/Math.max(1,root.scrollHeight-innerHeight));var pl=$('#pull');if(pl)pl.style.opacity=scrollY>200?0:1},{passive:true});

(function(){
  var c=document.getElementById('ggc');if(!c)return;
  var NF=73,FRONT=30,LAST=NF-1;
  // Frames: 0 = head turned left, FRONT = facing camera, LAST = head turned right (24 fps source).
  var blobs={},FR=function(i){return 'frames/v1/f'+(i<10?'0':'')+i+'.webp'},dead={},dataBlob=function(u){var t=atob(u.split(',')[1]),a=new Uint8Array(t.length);for(var k=0;k<t.length;k++)a[k]=t.charCodeAt(k);return new Blob([a],{type:'image/webp'})},getBlob=function(i){return blobs[i]||(blobs[i]=window.FRAMES?Promise.resolve(dataBlob(window.FRAMES[i])):fetch(FR(i)).then(function(r){if(!r.ok)throw 0;return r.blob()}))};
  var bmp={},pend={},hasBmp=!!window.createImageBitmap,dirty=true,TOUCH=matchMedia('(hover:none) and (pointer:coarse)').matches||(navigator.maxTouchPoints>0&&!matchMedia('(any-pointer:fine)').matches);
  function want(i){if(i<0||i>LAST||bmp[i]||pend[i]||(dead[i]&&Date.now()-dead[i]<8000))return;pend[i]=1;
    var done=function(b){bmp[i]=b;delete pend[i];dirty=true},fail=function(){delete pend[i];delete blobs[i];dead[i]=Date.now()};
    getBlob(i).then(function(bl){
      if(hasBmp){var dw=TOUCH?Math.min(900,Math.round((c.clientWidth||innerWidth)*(devicePixelRatio||1))||1280):0,
        pr=dw?createImageBitmap(bl,{resizeWidth:dw,resizeQuality:'medium',premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(function(){return createImageBitmap(bl)}):createImageBitmap(bl,{premultiplyAlpha:'none',colorSpaceConversion:'none'});pr.then(done,fail)}
      else{var m=new Image();m.onload=function(){done(m)};m.onerror=fail;m.src=URL.createObjectURL(bl)}
    }).catch(fail)}
  function evict(p){for(var k in bmp)if(Math.abs(k-p)>(TOUCH?26:8)){if(bmp[k].close)bmp[k].close();delete bmp[k]}}
  function near(i){for(var d=0;d<=LAST;d++){if(bmp[i-d])return i-d;if(bmp[i+d])return i+d}return -1}
  var gl=c.getContext('webgl',{antialias:false,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'}),ctx=null,U={},T=[],held=[-1,-1];
  if(gl){
    var vs='attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
    var fs='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n'+
      'varying vec2 uv;uniform sampler2D A,B;uniform float f,pitch;uniform vec2 tx;vec3 s(vec2 p){return mix(texture2D(A,p).rgb,texture2D(B,p).rgb,f);}'+
      // Nod: head, neck and collar move together as one rigid piece (neck length never changes); the blend happens low on the jacket.
      'void main(){vec3 c=s(uv);'+(TOUCH?'vec3 o=c;vec3 bg=vec3(.678,.065,.047);float a=smoothstep(.08,.24,distance(c,bg));vec3 u=clamp((o-bg*(1.-a))/max(a,.001),0.,1.);gl_FragColor=vec4(u*a,a);}':
      'vec3 n=s(uv+vec2(tx.x,0.))+s(uv-vec2(tx.x,0.))+s(uv+vec2(0.,tx.y))+s(uv-vec2(0.,tx.y));'+
      'vec3 o=clamp(c+(c-n*.25)*.55,0.,1.);vec3 bg=vec3(.678,.065,.047);float a=smoothstep(.08,.24,distance(c,bg));vec3 u=clamp((o-bg*(1.-a))/max(a,.001),0.,1.);gl_FragColor=vec4(u*a,a);}');
    var sh=function(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
    var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var pl=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
    ['A','B','f','pitch','tx'].forEach(function(n){U[n]=gl.getUniformLocation(P,n)});gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform2f(U.tx,1/1920,1/1080);
    for(var t=0;t<2;t++){var x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);T.push(x)}
  }else ctx=c.getContext('2d');
  function put(s,i){if(held[s]===i)return;var o=1-s;
    if(held[o]===i){var t=T[0];T[0]=T[1];T[1]=t;var h=held[0];held[0]=held[1];held[1]=h;return}
    gl.activeTexture(gl.TEXTURE0+s);gl.bindTexture(gl.TEXTURE_2D,T[s]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bmp[i]);held[s]=i}
  var MAXW=7680;if(gl){var mv=gl.getParameter(gl.MAX_VIEWPORT_DIMS),mr=gl.getParameter(gl.MAX_RENDERBUFFER_SIZE);MAXW=Math.min(7680,mv[0],mr,Math.floor(mv[1]*16/9))}if(TOUCH)MAXW=Math.min(MAXW,900);
  var CW=c.clientWidth;if(window.ResizeObserver)new ResizeObserver(function(){CW=c.clientWidth;dirty=true}).observe(c);
  function size(){var d=devicePixelRatio||1,w=Math.min(MAXW,Math.round((CW||c.clientWidth)*d)),h=Math.round(w*9/16);
    if(w&&(c.width!==w||c.height!==h)){c.width=w;c.height=h;if(gl)gl.viewport(0,0,w,h)}}
  var cur=FRONT,tx=FRONT,py=0,ty=0;
  function render(){
    size();var a=Math.floor(cur),f=cur-a,b=Math.min(LAST,a+1);
    if(!bmp[a]){a=near(a);if(a<0)return;b=a;f=0}else if(!bmp[b]){b=a;f=0}
    if(gl){put(0,a);if(b!==a)put(1,b);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T[0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T[b!==a?1:0]);
      gl.uniform1f(U.f,f);gl.uniform2f(U.tx,1/(bmp[a].width||1920),1/(bmp[a].height||1080));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
    else{ctx.imageSmoothingQuality='high';ctx.drawImage(bmp[a],0,0,c.width,c.height)}
    var H=document.getElementById('top');if(H){if(!H.classList.contains('gg-ready'))H.classList.add('gg-ready');if(gl&&!H.classList.contains('gg-keyed'))H.classList.add('gg-keyed')}
  }
  addEventListener('resize',function(){dirty=true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    // x = 0 (head turned left) ... .5 (facing camera) ... 1 (head turned right)
    var setX=function(x){x=Math.min(1,Math.max(0,x));tx=x<.5?FRONT*(x/.5):FRONT+(LAST-FRONT)*((x-.5)/.5)};
    var mq=matchMedia('(hover:none) and (pointer:coarse)'),af=matchMedia('(any-pointer:fine)'),tabUA=/iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),mob={get matches(){return mq.matches||tabUA||(navigator.maxTouchPoints>0&&!af.matches)}},tilt=false,sx=.5;
    var aim=function(e){if(e.pointerType==='touch')return; /* touch devices: tilt only. desktop: cursor only */
      setX(e.clientX/innerWidth)};
    addEventListener('pointermove',aim,{passive:true});addEventListener('pointerdown',aim,{passive:true});

    // ---- Phone tilt (touch devices only; desktop uses the cursor above): roll the phone left/right and the head follows ----
    var RANGE=25,      // degrees of tilt from upright that reach the full left / right turn (smaller = more sensitive)
        FLIP=1,        // set to -1 to reverse the direction
        SMOOTH=.18;    // 0-1, higher = snappier, lower = smoother
    var rawX=.5;
    var onTilt=function(e){
      if(!mob.matches)return;
      var be=e.beta,ga=e.gamma;if(be==null||ga==null||isNaN(be)||isNaN(ga))return;
      var ang=(screen.orientation&&screen.orientation.angle!=null)?screen.orientation.angle:(window.orientation||0),
          R=Math.PI/180,ux=-Math.cos(be*R)*Math.sin(ga*R),uy=Math.sin(be*R),v;
      // sideways lean measured from gravity: stays stable even when the phone is held upright (plain gamma flips there)
      if(ang===90)v=Math.asin(uy);else if(ang===-90||ang===270)v=-Math.asin(uy);else if(ang===180)v=Math.asin(ux);else v=-Math.asin(ux);
      tilt=true;rawX=.5+FLIP*(v/R)/(2*RANGE)};   // only store the target here; the render loop smooths it every frame
    var got=false,onTilt2=function(e){got=true;onTilt(e)};
    var startTilt=function(){addEventListener('deviceorientation',onTilt2,true);addEventListener('deviceorientationabsolute',onTilt2,true)};
    var pill=document.createElement('button');pill.type='button';
    pill.setAttribute('style','position:absolute;right:4vw;bottom:40%;z-index:6;display:none;font:600 12px "DM Sans",sans-serif;color:#16171a;background:#fff;border:0;border-radius:99px;padding:9px 14px;box-shadow:0 4px 14px rgba(0,0,0,.35)');
    var gm=document.querySelector('.gg-media');if(gm)gm.appendChild(pill);
    var say=function(t,tap){pill.textContent=t;pill.style.display=mob.matches?'block':'none';pill.style.pointerEvents=tap?'auto':'none'};
    var needsPerm=window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function';
    if(!window.DeviceOrientationEvent){say('Tilt not supported on this browser')}
    else if(!needsPerm){                       // Android / most browsers: starts by itself (page must be https)
      startTilt();
      setTimeout(function(){if(!got)say('No tilt data - open this page directly in Chrome over https')},2500);
      setTimeout(function(){if(got)pill.style.display='none'},2600);
    }else{                                     // iOS 13+: needs a tap to grant motion access
      say('Tap to enable tilt',true);
      var asked=false,ask=function(){if(asked||!mob.matches)return;asked=true;
        DeviceOrientationEvent.requestPermission().then(function(r){
          if(r==='granted'){startTilt();pill.style.display='none';setTimeout(function(){if(!got)say('No tilt data - check Settings > Safari > Motion & Orientation Access')},2500)}
          else{asked=false;say('Tilt blocked - Settings > Safari > Motion & Orientation Access',true)}}).catch(function(){asked=false})};
      pill.addEventListener('click',function(ev){ev.stopPropagation();ask()});
      addEventListener('touchend',ask,{passive:true});addEventListener('click',ask,{passive:true});
    }
  }
  var last=performance.now();
  // Runs on every display refresh (60 fps or higher); smoothing is time-based so speed is the same at any refresh rate.
  var heroVis=true;if(window.IntersectionObserver)new IntersectionObserver(function(e){heroVis=e[0].isIntersecting;if(heroVis)dirty=true}).observe(c);
  if(/[?&]fps\b/.test(location.search)){var fe=document.createElement('div');fe.setAttribute('style','position:fixed;left:6px;top:6px;z-index:99999;font:600 12px monospace;color:#0f0;background:#000a;padding:3px 6px;border-radius:6px;pointer-events:none');document.body.appendChild(fe);var fn=0,ft=performance.now();(function m(t){fn++;if(t-ft>=500){fe.textContent=Math.round(fn*1000/(t-ft))+' fps';fn=0;ft=t}requestAnimationFrame(m)})(ft)}
  (function frame(now){if(!heroVis){last=now;requestAnimationFrame(frame);return}
    var dt=Math.min(.05,(now-last)/1000);last=now;if(tilt){sx+=(rawX-sx)*(1-Math.exp(-dt*16));setX(sx)}   /* time-based smoothing, same feel at 60/90/120 Hz */
    var k=tilt?1:1-Math.exp(-dt*45),dc=tx-cur;
    if(Math.abs(dc)>.02){cur+=dc*k;dirty=true}else if(cur!==tx){cur=tx;dirty=true}
    var a=Math.round(cur),dir=dc>0?1:-1,j;if(TOUCH){for(j=-8;j<=8;j++)want(a+j);for(j=9;j<=22;j++)want(a+dir*j)}else{for(j=-3;j<=3;j++)want(a+j);for(j=4;j<=12;j++)want(a+dir*j)}
    if(dirty){dirty=false;render();evict(a)}
    requestAnimationFrame(frame)})(last);
})();
(function(){var n=document.querySelector('.nav'),h=document.querySelector('.gg-hero');if(!n||!h||!window.IntersectionObserver)return;
  new IntersectionObserver(function(e){n.classList.toggle('on-hero',e[0].isIntersecting)},{rootMargin:'0px 0px -85% 0px'}).observe(h)})();
(function(){var n=document.querySelector('.gg-name'),h=document.getElementById('top');if(!n)return;
  function fit(){var W=n.clientWidth;if(!W)return;[].forEach.call(n.children,function(l){l.style.fontSize='100px';var w=l.getBoundingClientRect().width;if(w)l.style.fontSize=(100*W/w)+'px'})}
  fit();addEventListener('resize',fit);addEventListener('load',fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  setTimeout(function(){fit();h&&h.classList.add('gg-ready')},2500)})();

// ---- premium animation layer ----
(function(){var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,pre=$('#pre');
 // intro curtain
 function hide(){pre.classList.add('out');setTimeout(function(){pre.remove()},1100)}
 if(RM)pre.remove();else{var t0=performance.now(),d=function(){setTimeout(hide,Math.max(0,1350-(performance.now()-t0)))};document.readyState==='complete'?d():addEventListener('load',d);setTimeout(d,3500)}
 // split-text headings
 function split(h){var k=0;(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}var w=document.createElement('span'),i=document.createElement('span');w.className='w';i.textContent=t;i.style.setProperty('--k',k++);w.appendChild(i);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})})(h);h.classList.add('sp')}
 document.querySelectorAll('.scene h2,.cta h2').forEach(split);
 // door spotlight
 var dr=$('#doors');dr.addEventListener('pointermove',function(e){var d=e.target.closest('.door');if(!d)return;var r=d.getBoundingClientRect();d.style.setProperty('--mx',(e.clientX-r.left)+'px');d.style.setProperty('--my',(e.clientY-r.top)+'px')});
 // custom cursor
 if(false){var ring=$('#cur'),dot=$('#cdot'),mx=-100,my=-100,rx=-100,ry=-100;
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;var hh=!!(e.target.closest&&e.target.closest('.gg-hero'));ring.classList.toggle('on',!hh);dot.classList.toggle('on',!hh);dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';ring.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button,.door,.wk,.cord,input,textarea')))},{passive:true});
  document.addEventListener('mouseleave',function(){ring.classList.remove('on');dot.classList.remove('on')});
  (function f(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';requestAnimationFrame(f)})()}
 // parallax headings
 var par=[].slice.call(document.querySelectorAll('.scene h2,.cta h2'));
 if(!RM)(function(){var lY=-1,lH=-1,settle=6;(function f(){var y=scrollY,h=innerHeight;if(y!==lY||h!==lH){lY=y;lH=h;settle=6}
   if(settle>0){settle--;var rs=par.map(function(e){return e.getBoundingClientRect()});
    par.forEach(function(e,i){var r=rs[i];if(r.bottom<0||r.top>h)return;e.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*-.07).toFixed(1)+'px,0)'})}
   requestAnimationFrame(f)})()})();
})();

(function(){var pt=document.getElementById('pt');if(!pt)return;var D=document.documentElement,E='cubic-bezier(.76,0,.24,1)';
 function reveal(){pt.style.transition='none';pt.style.transform='none';D.classList.remove('cover');void pt.offsetWidth;
  pt.style.transition='transform .6s '+E;pt.style.transform='translateY(-101%)';
  setTimeout(function(){pt.style.cssText=''},700);try{sessionStorage.removeItem('pt')}catch(e){}}
 if(D.classList.contains('cover')){requestAnimationFrame(function(){requestAnimationFrame(reveal)});setTimeout(function(){if(D.classList.contains('cover'))reveal()},2500)}
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
  var h=a.getAttribute('href');if(!/^(reviews|kundi_file)\.html/.test(h))return;e.preventDefault();
  try{sessionStorage.setItem('pt','1')}catch(_){}
  pt.style.transition='transform .6s '+E;pt.style.transform='translateY(0)';
  setTimeout(function(){location.href=h},620)});
 
 /* ---- smooth in-page "page" transitions (Home / Work / My story / Reviews / Contact) ---- */
 var RMq=matchMedia('(prefers-reduced-motion: reduce)').matches,busy=false;
 var SECS=['#top','#work','#about','#story','#reviews','#contact'],trail=[];
 function curSec(){var c='#top';SECS.forEach(function(x){var n=document.querySelector(x);if(n&&n.getBoundingClientRect().top<=innerHeight*.2)c=x});return c}
 function pgTo(id,push){
  var tgt=document.querySelector(id);if(!tgt)return;
  if(push&&!busy){var cs=curSec();if(cs!==id)trail.push(cs)}
  if(RMq){tgt.scrollIntoView({behavior:'auto',block:'start'});if(push)try{history.pushState(null,'',id)}catch(_){}return}
  if(busy)return;busy=true;
  pt.style.transition='transform .55s '+E;pt.style.transform='translateY(0)';
  setTimeout(function(){
   var b=document.getElementById('back');if(b&&b.classList.contains('show'))b.click();
   D.style.scrollBehavior='auto';
   tgt.scrollIntoView({behavior:'auto',block:'start'});
   if(push)try{history.pushState(null,'',id)}catch(_){}
   requestAnimationFrame(function(){requestAnimationFrame(function(){
    pt.style.transition='none';pt.style.transform='none';void pt.offsetWidth;
    pt.style.transition='transform .6s '+E;pt.style.transform='translateY(-101%)';
    setTimeout(function(){pt.style.cssText='';D.style.scrollBehavior='';busy=false},650)})})
  },580)}
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
  var h=a.getAttribute('href');if(h.length<2||h==='#admin'||!document.querySelector(h))return;
  e.preventDefault();pgTo(h,true)});
 addEventListener('popstate',function(){var rp=document.getElementById('rvPage');if(window.__rvBack||(rp&&rp.classList.contains('on'))){window.__rvBack=0;return} /* closing the all-reviews page must keep you where you were, not jump home */
 var h=location.hash;if(h&&h!=='#admin'&&document.querySelector(h))pgTo(h,false);else if(!h)pgTo('#top',false)});

 /* ---- phone Back gesture = previous section of the site, not leaving the website ---- */
 var secT=0;
 function secSettle(){
  if(busy||D.classList.contains('rpl')||document.querySelector('.det.open,.wlb,.mdl,.fbm.on')||location.hash==='#all-reviews')return;
  var c=curSec(),hs=location.hash||'#top';
  if(c===hs)return;
  try{history.pushState(null,'',c)}catch(_){}}
 addEventListener('scroll',function(){clearTimeout(secT);secT=setTimeout(secSettle,450)},{passive:true});

 /* ---- swipe back from either screen edge (phone/tablet only; desktop keeps the Back button) ---- */
 var touchDev={get matches(){return matchMedia('(hover:none) and (pointer:coarse)').matches||(navigator.maxTouchPoints>0&&!matchMedia('(any-pointer:fine)').matches)}};
 function goBack(){
  var b=document.getElementById('back');
  if(b&&b.classList.contains('show')){b.click();return}   /* inside a craft -> back to all crafts */
  if(document.querySelector('.mdl'))return;
  var prev=trail.pop();if(prev)pgTo(prev,false)}           /* otherwise -> previous page */
 var sw=null,EDGE=44,MINX=56;
 addEventListener('touchstart',function(e){
  if(!touchDev.matches||e.touches.length!==1||document.querySelector('.wlb')||(e.target.closest&&e.target.closest('.sidenav'))){sw=null;return}
  var t=e.touches[0],vw=innerWidth,bb=document.getElementById('back'),inCraft=!!(bb&&bb.classList.contains('show'));
  sw=(inCraft||t.clientX<=EDGE||t.clientX>=vw-EDGE)?{x:t.clientX,y:t.clientY,left:t.clientX<vw/2,craft:inCraft}:null},{passive:true});
 addEventListener('touchend',function(e){
  if(!sw)return;var t=e.changedTouches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y,s=sw;sw=null;
  if(Math.abs(dx)<MINX||Math.abs(dx)<Math.abs(dy)*1.3)return;
  if(s.craft){if(dx>0||!s.left)goBack();return}            /* in a craft: swipe right anywhere (or left from the right half) */
  if((s.left&&dx>0)||(!s.left&&dx<0))goBack()},{passive:true});
 addEventListener('touchcancel',function(){sw=null},{passive:true});
 /* one-time hint the first time a craft is opened on touch devices */
 var bkEl=document.getElementById('back'),hinted=false;
 if(bkEl)new MutationObserver(function(){
  if(!touchDev.matches||hinted||!bkEl.classList.contains('show'))return;hinted=true;
  var h=document.createElement('div');h.textContent='Swipe right to go back';
  h.setAttribute('style','position:fixed;left:50%;bottom:calc(28px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:61;background:#2a3338;color:#fff;font:600 13px "DM Sans",sans-serif;padding:10px 16px;border-radius:99px;transition:opacity .5s;pointer-events:none;white-space:nowrap');
  document.body.appendChild(h);setTimeout(function(){h.style.opacity=0},2600);setTimeout(function(){h.remove()},3200)
 }).observe(bkEl,{attributes:true,attributeFilter:['class']});
 addEventListener('pageshow',function(e){if(e.persisted){pt.style.cssText='';D.classList.remove('cover')}});
})();
</script><script>(function(){var box=document.querySelector('.abi .in'),sp=box&&box.querySelectorAll('.svorb span');if(!sp||!sp.length)return;
var W=box.offsetWidth,vis=true,t0=performance.now(),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
new ResizeObserver(function(){W=box.offsetWidth}).observe(box);
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)requestAnimationFrame(f)}).observe(box);
var n=sp.length,tilt=-9*Math.PI/180,ct=Math.cos(tilt),st=Math.sin(tilt);
function f(now){if(!vis)return;var a0=rm?0:(now-t0)/1000*0.45;
for(var i=0;i<n;i++){var a=a0+i*2*Math.PI/n,x=Math.cos(a)*.145*W,y=Math.sin(a)*.04*W,z=Math.sin(a);
var X=.765*W+x*ct-y*st,Y=.335*W*.5625*1.0+x*st+y*ct;
var sc=.8+.2*(z+1)/2,op=.35+.65*(z+1)/2,el=sp[i];
el.style.transform='translate3d('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px,0) translate(-50%,-50%) scale('+sc.toFixed(3)+')';
el.style.opacity=op.toFixed(2);el.style.zIndex=z>0?3:1;el.style.filter=z>0?'none':'blur(.6px)'}
if(!rm)requestAnimationFrame(f)}
requestAnimationFrame(f)})();</script>
<script>(function(){var h=document.documentElement,own=function(){return h.classList.contains('own')},
 inp=function(t){return t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)};
 var sh=document.createElement('div');sh.id='shd';document.body.appendChild(sh);
 function on(t,f){document.addEventListener(t,f,true)}
 on('contextmenu',function(e){if(!own()&&!inp(e.target))e.preventDefault()});
 on('dragstart',function(e){if(!own())e.preventDefault()});
 on('copy',function(e){if(!own()&&!inp(e.target))e.preventDefault()});
 on('cut',function(e){if(!own()&&!inp(e.target))e.preventDefault()});
 on('selectstart',function(e){if(!own()&&!inp(e.target))e.preventDefault()});
 on('keydown',function(e){if(own())return;var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
  if(k==='f12'||(c&&['s','u','p','a'].indexOf(k)>-1&&!inp(e.target))||(c&&e.shiftKey&&['i','j','c','s'].indexOf(k)>-1)||(e.metaKey&&e.shiftKey&&['3','4','5'].indexOf(k)>-1))e.preventDefault()});
 on('keyup',function(e){if(own())return;if(e.key==='PrintScreen'){try{navigator.clipboard.writeText('Screenshots are disabled. © Abhilash Narayan')}catch(_){}h.classList.add('shield');setTimeout(function(){if(document.hasFocus())h.classList.remove('shield')},1500)}});
 addEventListener('blur',function(){h.classList.add('shield')});addEventListener('focus',function(){h.classList.remove('shield')});
 document.addEventListener('visibilitychange',function(){document.hidden?h.classList.add('shield'):h.classList.remove('shield')});
})()</script>
<div id="rvPage" role="dialog" aria-modal="true" aria-labelledby="rpT" tabindex="-1" aria-hidden="true">
<div class="rp-top"><b>AN.</b><button type="button" class="rp-x" id="rpX">Close <span aria-hidden="true">✕</span></button></div>
<div class="rp-w">
<div class="rp-h"><h2 id="rpT">Kind words<span>from happy clients.</span></h2><p>Feedback from clients, students and collaborators I've worked with on branding, illustration and design projects.</p>
<div class="rp-sum" id="rpSum" hidden><span class="rp-big" id="rpAvg">5.0</span><span><span class="rp-st" id="rpSt" aria-hidden="true"></span><small id="rpCnt"></small></span></div></div>
<div class="rp-grid" id="rpGrid" aria-live="polite"></div>
<div class="rp-foot"><h3>Worked with me?<br>Tell me how it went.</h3><button type="button" class="rp-btn" id="rpShare">Share your feedback</button></div>
</div></div>

<div class="fbm" id="fbModal" role="dialog" aria-modal="true" aria-labelledby="fbT" aria-describedby="fbS" hidden>
<div class="scrim" data-close></div>
<div class="pn" tabindex="-1">
<button type="button" class="x" data-close aria-label="Close feedback form"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5l11 11M12.5 1.5l-11 11"/></svg></button>
<div class="hd2">
<div class="eb"><i></i>Feedback</div>
<h2 id="fbT">Share your feedback.<span>It means a lot.</span></h2>
<p class="sub" id="fbS">Worked with me as a client, student or collaborator? Tell me how it went. Your feedback will appear on this site for others to read.</p>
</div>
<form id="fbForm" novalidate autocomplete="on">
<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="fd"><span class="lb" id="fbRl">Your experience</span><div class="stars" id="fbStars" role="radiogroup" aria-labelledby="fbRl"></div></div>
<div class="fd"><span class="lb" id="fbWl">I was a</span>
<div class="chips" role="radiogroup" aria-labelledby="fbWl">
<label><input type="radio" name="who" value="Client" checked><span>Client</span></label>
<label><input type="radio" name="who" value="Student"><span>Student</span></label>
<label><input type="radio" name="who" value="Collaborator"><span>Collaborator</span></label>
<label><input type="radio" name="who" value="Visitor"><span>Visitor</span></label>
</div></div>
<div class="row">
<div class="fd"><label for="fbN">Name <em>(shown publicly)</em></label><input type="text" id="fbN" name="name" placeholder="Your name" maxlength="80" required autocomplete="name"></div>
<div class="fd"><label for="fbE">Email <em>(private, optional)</em></label><input type="email" id="fbE" name="email" placeholder="you@email.com" maxlength="120" autocomplete="email"></div>
</div>
<div class="fd"><label for="fbM">Your message</label><textarea id="fbM" name="message" placeholder="What stood out, and what could be better?" maxlength="1200" required></textarea><span class="cnt" id="fbC">0 / 1200</span></div>
<div class="er" id="fbEr" role="alert" aria-live="polite"></div>
<div class="ft2"><span class="nt">Your email is never shown. Only your name, rating and message are public.</span><button type="submit" class="go" id="fbGo"><span>Send feedback</span><i aria-hidden="true">→</i></button></div>
</form>
<div class="ok" id="fbOk" role="status" aria-live="polite"><div class="ck"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M7 15.500l5.500 5.500L23 9.500"/></svg></div><h2>Thank you<span id="fbNm"></span></h2><p>Your feedback is now live on the site. I appreciate you taking the time.</p><div class="acs"><button type="button" class="gh" data-close>Close</button></div></div>
</div></div>
<script>(function(){
var API='/api/feedback',h=document.documentElement;
var m=document.getElementById('fbModal'),oF=document.getElementById('fbOpen');if(!m||!oF)return;
var f=document.getElementById('fbForm'),st=document.getElementById('fbStars'),er=document.getElementById('fbEr'),go=document.getElementById('fbGo'),
 ta=document.getElementById('fbM'),cn=document.getElementById('fbC'),nm=document.getElementById('fbN'),
 lab=['','Poor','Fair','Good','Great','Outstanding'],rate=0,last=null,busy=false;
function raf2(fn){requestAnimationFrame(function(){requestAnimationFrame(fn)})}
function show(){last=document.activeElement;m.hidden=false;h.classList.add('fbl');raf2(function(){m.classList.add('on');setTimeout(function(){nm.focus({preventScroll:true})},350)})}
function hide(){m.classList.remove('on');h.classList.remove('fbl');if(last&&last.focus)last.focus({preventScroll:true});setTimeout(function(){if(!m.classList.contains('on')){m.hidden=true;if(m.classList.contains('done'))resetForm()}},480)}
function resetForm(){m.classList.remove('done');f.reset();rate=0;paint(0);sb.forEach(function(y){y.setAttribute('aria-checked','false')});cn.textContent='0 / 1200'}
function foc(){return Array.prototype.filter.call(m.querySelectorAll('button,a[href],input:not(.hp),textarea'),function(e){return !e.disabled&&e.offsetParent!==null&&e.tabIndex>=0})}
var star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600L2.500 9.400l6.600-.8z"/></svg>';
for(var i=1;i<=5;i++){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.setAttribute('aria-label',i+' of 5 stars, '+lab[i]);b.dataset.v=i;b.innerHTML=star;st.appendChild(b)}
var rt=document.createElement('span');rt.className='rt';st.appendChild(rt);
var sb=st.querySelectorAll('button');
function paint(v){sb.forEach(function(x,k){x.classList.toggle('on',k<v)});rt.textContent=lab[v]||''}
sb.forEach(function(x,k){x.tabIndex=k===0?0:-1;
 x.addEventListener('click',function(){rate=+x.dataset.v;sb.forEach(function(y){y.setAttribute('aria-checked',+y.dataset.v===rate)});paint(rate);er.textContent=''});
 x.addEventListener('mouseenter',function(){paint(+x.dataset.v)});
 x.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'||e.key==='ArrowUp'?1:e.key==='ArrowLeft'||e.key==='ArrowDown'?-1:0;if(!d)return;e.preventDefault();var n=Math.min(5,Math.max(1,(rate||k+1)+d));sb[n-1].focus();sb[n-1].click()})});
st.addEventListener('mouseleave',function(){paint(rate)});
ta.addEventListener('input',function(){cn.textContent=ta.value.length+' / 1200';ta.removeAttribute('aria-invalid')});
nm.addEventListener('input',function(){nm.removeAttribute('aria-invalid')});
oF.addEventListener('click',show);
m.addEventListener('click',function(e){if(e.target.closest('[data-close]'))hide()});
document.addEventListener('keydown',function(e){if(!m.classList.contains('on'))return;
 if(e.key==='Escape'){e.preventDefault();hide();return}
 if(e.key==='Tab'){var l=foc();if(!l.length)return;var a=l[0],z=l[l.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
function fail(t){er.textContent=t;busy=false;go.disabled=false;go.classList.remove('ld')}
f.addEventListener('submit',function(e){e.preventDefault();if(busy)return;er.textContent='';
 var name=nm.value.trim(),msg=ta.value.trim(),mail=f.email.value.trim();
 if(f.botcheck.checked||f.website.value){return}
 if(!rate){er.textContent='Please pick a star rating.';sb[0].focus();return}
 if(!name){nm.setAttribute('aria-invalid','true');er.textContent='Please add your name.';nm.focus();return}
 if(msg.length<10){ta.setAttribute('aria-invalid','true');er.textContent='Please write a few words (at least 10 characters).';ta.focus();return}
 if(mail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){f.email.setAttribute('aria-invalid','true');er.textContent='That email does not look right.';f.email.focus();return}
 busy=true;go.disabled=true;go.classList.add('ld');
 var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},15000);
 fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:name,email:mail,rating:rate,role:f.who.value||'Visitor',message:msg,hp:f.website.value}),signal:ctl.signal})
 .then(function(r){clearTimeout(tm);return r.json().catch(function(){return{}}).then(function(j){return{s:r.status,j:j}})})
 .then(function(r){if(r.s!==201)throw r.s;busy=false;go.disabled=false;go.classList.remove('ld');strip();
  document.getElementById('fbNm').textContent=name?', '+name.split(' ')[0]+'.':'.';m.classList.add('done');m.querySelector('.pn').scrollTop=0;m.querySelector('.pn').focus({preventScroll:true})})
 .catch(function(c){clearTimeout(tm);fail(c===429?'Too many submissions. Please try again in a few minutes.':c===503?'Feedback storage is not set up yet. Please try again later.':'Could not send right now. Please check your connection and try again.')})});
/* ---- live reviews strip + summary on the homepage ---- */
var sum=document.getElementById('rvSum'),rSt=document.getElementById('rvSt'),rPl=document.getElementById('rvPl'),rTx=document.getElementById('rvTx'),mq=document.querySelector('.mq'),
 PAL=['#2f6fd0','#e0457b','#6fa883','#d8742a','#8a5cf6','#0e9aa7'];
var BUILTIN=[{id:'first-client',name:'A happy client',role:'Client',rating:5,message:'Abhilash listened carefully and turned my rough idea into a clean, memorable brand identity. The process was clear, the files were ready to use, and the result looked great everywhere we used it.'}];
function strip(){fetch(API+'?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){apply(j.items||[])}).catch(function(){apply([])})}
function apply(it){it=it.concat(BUILTIN);
  if(!it.length){if(mq)mq.hidden=true;rSt.style.display='none';rPl.style.display='none';rTx.textContent='No feedback yet. Be the first to share yours.';return}
  var tot=it.reduce(function(a,x){return a+x.rating},0),av=tot/it.length;
  rSt.textContent=new Array(Math.round(av)+1).join('\u2605');rSt.style.display='';rPl.textContent=av.toFixed(1)+' average';rPl.style.display='';
  rTx.textContent='Real feedback from '+it.length+(it.length===1?' person':' people')+' I\u2019ve worked with.';
  var list=it.map(function(x,i){return{q:x.message,n:x.name,r:x.role,s:x.rating,c:PAL[i%PAL.length]}});
  window.REVIEWS=list;if(window.__setRv)window.__setRv(list);if(mq)mq.hidden=false}
strip();
if(/[?&]feedback=1/.test(location.search)){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}setTimeout(show,2600)}
})();</script>
<script>(function(){
var pg=document.getElementById('rvPage'),link=document.getElementById('allRv');if(!pg||!link)return;
var H='#all-reviews',API='/api/feedback',PAL=['#2f6fd0','#e0457b','#6fa883','#d8742a','#8a5cf6','#0e9aa7'],
/* Built-in review shown with live ones. Replace with real feedback or delete. */
STATIC=[{id:'first-client',name:'A happy client',role:'Client',rating:5,message:'Abhilash listened carefully and turned my rough idea into a clean, memorable brand identity. The process was clear, the files were ready to use, and the result looked great everywhere we used it.'}],
grid=document.getElementById('rpGrid'),sum=document.getElementById('rpSum'),items=STATIC.slice(),pushed=false,last=null,D=document.documentElement;
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function col(i){return PAL[i%PAL.length]}
function ini(n){return String(n||'?').trim().split(/\s+/).map(function(w){return w[0]}).join('').slice(0,2).toUpperCase()}
function stars(n){n=Math.max(1,Math.min(5,Math.round(n)||5));return new Array(n+1).join('\u2605')}
function card(x,i){return '<figure class="rp-c" style="--c:'+col(i)+'"><span class="rp-st" aria-label="'+(x.rating||5)+' out of 5 stars">'+stars(x.rating)+'</span><q>'+esc(x.message)+'</q><figcaption class="rp-who"><span class="rp-av" aria-hidden="true">'+esc(ini(x.name))+'</span><span><b>'+esc(x.name)+'</b><small>'+esc(x.role||'Client')+'</small></span></figcaption></figure>'}
function render(){
 grid.innerHTML=items.map(card).join('');
 var t=items.reduce(function(a,x){return a+(+x.rating||5)},0),av=t/items.length;
 document.getElementById('rpAvg').textContent=av.toFixed(1);document.getElementById('rpSt').textContent=stars(av);
 document.getElementById('rpCnt').textContent='Based on '+items.length+(items.length===1?' review':' reviews');sum.hidden=false}
function load(){render();fetch(API+'?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var l=j.items||[];if(l.length){items=l.concat(STATIC);render()}}).catch(function(){})}
function open(push){if(pg.classList.contains('on'))return;last=document.activeElement;load();pg.setAttribute('aria-hidden','false');pg.scrollTop=0;D.classList.add('rpl');
 if(push){try{history.pushState({rv:1},'',H);pushed=true}catch(e){}}
 requestAnimationFrame(function(){requestAnimationFrame(function(){pg.classList.add('on');setTimeout(function(){document.getElementById('rpX').focus({preventScroll:true})},300)})})}
function close(fromPop){if(!pg.classList.contains('on'))return;pg.classList.remove('on');pg.setAttribute('aria-hidden','true');D.classList.remove('rpl');
 if(!fromPop&&location.hash===H){if(pushed){pushed=false;window.__rvBack=1;history.back()}else{try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}
 if(last&&last.focus)last.focus({preventScroll:true})}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#allRv');if(!a)return;e.preventDefault();e.stopImmediatePropagation();open(true)},true);
document.getElementById('rpX').addEventListener('click',function(){close(false)});
document.getElementById('rpShare').addEventListener('click',function(){var b=document.getElementById('fbOpen');if(b)b.click()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pg.classList.contains('on')&&!(document.getElementById('fbModal')||{}).classList.contains('on')){close(false)}});
addEventListener('popstate',function(){if(location.hash===H)open(false);else close(true)});
var fm=document.getElementById('fbModal');if(fm)new MutationObserver(function(){if(fm.classList.contains('done')&&pg.classList.contains('on'))setTimeout(load,600)}).observe(fm,{attributes:true,attributeFilter:['class']});
if(location.hash===H)open(false);
})();</script>

<div id="svDlg" role="dialog" aria-modal="true" aria-labelledby="svT" aria-hidden="true"><div class="sv-c"><button type="button" class="sv-x" id="svX" aria-label="Close">✕</button><h3 id="svT">Enquire</h3><p>Choose how you’d like to reach me. Your message is already written for this service and tailored to the app you pick.</p><div class="sv-l"><a id="svW" target="_blank" rel="noopener noreferrer" href="#"><svg viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100-1.500-.7-2.500-1.300-3.500-2.900-.3-.4.300-.4.800-1.400.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.7.700-1 1.500-1 2.300.1 1 .5 1.900 1.100 2.700 1.400 1.800 3.100 3.100 5.300 3.800.7.200 1.200.2 1.700.1.600-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.1-1.200-.1-.1-.3-.2-.5-.3z"/></svg><span>WhatsApp<small>Opens a chat with the message ready</small></span></a><a id="svM" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7l8.500 6.500L20.500 7"/></svg><span>Email<small>Opens your default mail app</small></span></a><a id="svL" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/abhilash-narayan-5ba053345"><svg viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M4.500 8.800h3.700V20H4.500V8.800zM6.300 3.200a2.150 2.150 0 110 4.300 2.150 2.150 0 010-4.300zM10.500 8.800h3.500v1.500h.1c.5-.9 1.700-1.800 3.500-1.800 3.700 0 4.400 2.400 4.400 5.600V20h-3.700v-5.200c0-1.200 0-2.800-1.700-2.800s-2 1.300-2 2.700V20h-3.700V8.800z"/></svg><span>LinkedIn<small>Copies the message, then opens my profile</small></span></a></div><p class="sv-n" id="svN" role="status" aria-live="polite"></p></div></div>
<script>(function(){
var WA='919072999638',MAIL='thecreatorabhilash@gmail.com',box=document.getElementById('svDlg');if(!box)return;
var T=document.getElementById('svT'),W=document.getElementById('svW'),M=document.getElementById('svM'),L=document.getElementById('svL'),N=document.getElementById('svN'),X=document.getElementById('svX'),cur=null,last=null,e=encodeURIComponent;
function copy(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t);return new Promise(function(ok,no){var x=document.createElement('textarea');x.value=t;x.setAttribute('readonly','');x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy')?ok():no()}catch(er){no()}x.remove()})}
function msgs(b){var P=String(b||'').split(/\r?\n/).map(function(x){return x.trim()}).filter(Boolean),g=function(i){return P[i]||''};
 /* Email: full, formal. WhatsApp: short and friendly. LinkedIn: concise and professional. No name placeholder in any of them. */
 return{mail:['Hi Abhilash,',g(1),g(2),g(3),g(4),'Best regards,'].filter(Boolean).join('\n'),
  wa:'Hi Abhilash! \uD83D\uDC4B\n'+g(1)+'\n'+g(3)+'\nThanks!',
  li:'Hi Abhilash, '+g(1)+' '+g(3)+' Thank you!'}}
function open(a){cur={sv:a.dataset.sv,su:a.dataset.su,body:a.dataset.body,m:msgs(a.dataset.body)};last=a;N.textContent='';
 T.textContent='Enquire about '+cur.sv;
 W.href='https://wa.me/'+WA+'?text='+e(cur.m.wa);
 M.href='mailto:'+MAIL+'?subject='+e(cur.su)+'&body='+e(cur.m.mail).replace(/%0A/g,'%0D%0A');
 box.setAttribute('aria-hidden','false');box.classList.add('on');setTimeout(function(){W.focus({preventScroll:true})},60)}
function hide(){box.classList.remove('on');box.setAttribute('aria-hidden','true');if(last&&last.focus)last.focus({preventScroll:true})}
document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('.svl a[data-sv]');if(!a)return;ev.preventDefault();open(a)});
L.addEventListener('click',function(){if(!cur)return;copy(cur.m.li).then(function(){N.textContent='Message copied. Paste it into the LinkedIn chat.'},function(){N.textContent='Open my profile and send your message there.'})});
X.addEventListener('click',hide);box.addEventListener('click',function(ev){if(ev.target===box)hide()});
document.addEventListener('keydown',function(ev){if(!box.classList.contains('on'))return;if(ev.key==='Escape')hide();
 if(ev.key==='Tab'){var f=[X,W,M,L],i=f.indexOf(document.activeElement);if(ev.shiftKey&&i<=0){ev.preventDefault();L.focus()}else if(!ev.shiftKey&&i===f.length-1){ev.preventDefault();X.focus()}}});
})();</script>
<style>a[href*="netlify.com"],[class*="netlify" i],[id*="netlify" i]{display:none!important}</style><script>(function(){var re=/powered\s+by\s+netlify/i;function sweep(){try{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,hit=[];while(n=w.nextNode()){if(re.test(n.nodeValue)){var e=n.parentElement;while(e&&e.parentElement&&e.parentElement!==document.body&&e.textContent.length<80&&e.parentElement.textContent.length<80)e=e.parentElement;if(e&&e!==document.body&&e!==document.documentElement&&e.textContent.length<120)hit.push(e)}}hit.forEach(function(e){e.style.setProperty('display','none','important')})}catch(_){}}
var tm=0;function later(){clearTimeout(tm);tm=setTimeout(sweep,400)}sweep();addEventListener('load',sweep);try{new MutationObserver(later).observe(document.body,{childList:true})}catch(_){}setTimeout(sweep,3000);setTimeout(sweep,8000)})();</script><!-- ===== Visitor survey (appears 60s after arrival; answers go to /api/survey, visible only in admin) ===== -->
<style>
#syv{--sy-glow:#2e0806;--sy-ac:#e0302a;position:fixed;right:clamp(14px,2vw,28px);bottom:clamp(14px,2vw,28px);z-index:55;width:min(380px,calc(100vw - 28px));visibility:hidden;opacity:0;transform:translateY(22px) scale(.985);transition:opacity .5s ease,transform .8s cubic-bezier(.2,.9,.3,1.05),visibility 0s linear .5s}
:root[data-theme="light"] #syv{--sy-glow:#f6ecc4}
#syv[hidden]{display:none}
#syv.on{visibility:visible;opacity:1;transform:none;transition:opacity .5s ease,transform .8s cubic-bezier(.2,.9,.3,1.05),visibility 0s}
#syv .sy-p{position:relative;overflow:hidden;background:radial-gradient(80% 55% at 100% 0%,var(--sy-glow),transparent 72%),var(--card);color:var(--fg);border:1px solid var(--ln);border-radius:24px;padding:22px 22px 18px;box-shadow:0 32px 70px #0008,0 0 0 1px #ffffff08 inset;outline:0}
:root[data-theme="light"] #syv .sy-p{box-shadow:0 26px 60px #16171a24,0 0 0 1px #16171a08 inset}
#syv .sy-x{position:absolute;top:16px;right:16px;width:32px;height:32px;border-radius:50%;border:1px solid var(--ln);background:none;color:var(--fg);display:grid;place-items:center;cursor:pointer;transition:background .3s,color .3s,transform .45s cubic-bezier(.2,.9,.3,1.3)}
#syv .sy-x:hover{background:var(--fg);color:var(--bg);transform:rotate(90deg)}
#syv .sy-x svg{width:11px;height:11px}
#syv .sy-eb{display:flex;gap:8px;align-items:center;font-size:12px;letter-spacing:.04em;color:var(--mut);padding-right:44px}
#syv .sy-eb i{width:7px;height:7px;border-radius:50%;background:var(--sy-ac);box-shadow:0 0 0 0 #e0302a88;animation:pu 2s infinite}
#syv .sy-bar{display:flex;gap:5px;margin:15px 0 20px}
#syv .sy-bar b{flex:1;height:3px;border-radius:3px;background:var(--ln);transition:background .5s}
#syv .sy-bar b.on{background:var(--fg)}
#syv .sy-b{animation:syin .5s cubic-bezier(.2,.9,.3,1.05)}
@keyframes syin{from{opacity:0;transform:translateX(14px)}}
#syv h3{font-size:22px;line-height:1.12;margin:0}
#syv .sy-h{margin:9px 0 0;font-size:13px;line-height:1.55;color:var(--mut);max-width:38ch}
#syv .sy-ch{display:grid;gap:8px;margin-top:18px}
#syv .sy-ch label{position:relative;display:block;cursor:pointer}
#syv .sy-ch input{position:absolute;opacity:0;inset:0;cursor:pointer;margin:0}
#syv .sy-ch span{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;border:1px solid var(--ln);border-radius:14px;font:500 14px 'DM Sans',sans-serif;transition:border-color .3s,background .3s,transform .3s}
#syv .sy-ch span:after{content:"";flex:none;width:16px;height:16px;border-radius:50%;border:1px solid var(--ln);transition:background .3s,border-color .3s,box-shadow .3s}
#syv .sy-ch label:hover span{border-color:var(--mut);transform:translateY(-1px)}
#syv .sy-ch input:checked+span{border-color:var(--fg);background:#ffffff08}
:root[data-theme="light"] #syv .sy-ch input:checked+span{background:#16171a08}
#syv .sy-ch input:checked+span:after{background:var(--fg);border-color:var(--fg);box-shadow:inset 0 0 0 3.5px var(--card)}
#syv .sy-ch input:focus-visible+span{outline:2px solid var(--sy-ac);outline-offset:3px}
#syv .sy-st{display:flex;gap:4px;margin-top:20px}
#syv .sy-st button{background:none;border:0;padding:2px;cursor:pointer;color:var(--ln);line-height:0;transition:transform .3s cubic-bezier(.2,.9,.3,1.4),color .25s}
#syv .sy-st button svg{width:34px;height:34px;fill:currentColor}
#syv .sy-st button.on{color:var(--fg)}
#syv .sy-st button:hover{transform:scale(1.15) rotate(-6deg)}
#syv .sy-st button:focus-visible{outline:2px solid var(--sy-ac);outline-offset:3px;border-radius:8px}
#syv .sy-rt{min-height:20px;margin-top:10px;font-size:13px;color:var(--mut)}
#syv .sy-f{display:grid;gap:10px;margin-top:18px}
#syv .sy-f input[type=text],#syv .sy-f input[type=email],#syv .sy-f textarea{width:100%;font:500 14px/1.5 'DM Sans',sans-serif;color:var(--fg);background:#ffffff08;border:1px solid var(--ln);border-radius:14px;padding:12px 14px;outline:0;transition:border-color .3s,background .3s,box-shadow .3s}
:root[data-theme="light"] #syv .sy-f input[type=text],:root[data-theme="light"] #syv .sy-f input[type=email],:root[data-theme="light"] #syv .sy-f textarea{background:#16171a08}
#syv .sy-f textarea{min-height:92px;resize:none}
#syv .sy-f input::placeholder,#syv .sy-f textarea::placeholder{color:var(--mut);opacity:.75}
#syv .sy-f input:focus,#syv .sy-f textarea:focus{border-color:var(--sy-ac);box-shadow:0 0 0 4px #e0302a22}
#syv [aria-invalid=true]{border-color:var(--sy-ac)!important}
#syv .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
#syv .sy-er{min-height:18px;margin-top:10px;font-size:13px;color:var(--sy-ac)}
#syv .sy-ft{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px}
#syv .sy-tx{background:none;border:0;padding:8px 2px;color:var(--mut);font:500 13px 'DM Sans',sans-serif;cursor:pointer;transition:color .3s}
#syv .sy-tx:hover{color:var(--fg)}
#syv .sy-tx:focus-visible{outline:2px solid var(--sy-ac);outline-offset:3px;border-radius:6px}
#syv .sy-go{display:inline-flex;align-items:center;gap:12px;background:var(--fg);color:var(--bg);border:0;border-radius:99px;padding:5px 5px 5px 20px;font:600 14px 'DM Sans',sans-serif;cursor:pointer;transition:opacity .3s}
#syv .sy-go i{font-style:normal;width:34px;height:34px;border-radius:50%;background:var(--bg);color:var(--fg);display:grid;place-items:center;font-size:16px;transition:transform .45s cubic-bezier(.2,.9,.3,1.3)}
#syv .sy-go:hover:not(:disabled) i{transform:translateX(4px)}
#syv .sy-go:disabled{opacity:.6;cursor:progress}
#syv .sy-go.ld i{animation:spin .9s linear infinite}
#syv .sy-go:focus-visible{outline:2px solid var(--sy-ac);outline-offset:3px}
#syv .sy-ok{padding:6px 0 4px;animation:syin .6s cubic-bezier(.2,.9,.3,1.05)}
#syv .sy-ck{width:56px;height:56px;border-radius:50%;border:1px solid var(--ln);display:grid;place-items:center;margin-bottom:20px;background:#2fd06a14}
#syv .sy-ck svg{width:26px;height:26px;stroke:#2fd06a;fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:30;stroke-dashoffset:30;animation:sydr .7s .2s cubic-bezier(.6,0,.2,1) forwards}
@keyframes sydr{to{stroke-dashoffset:0}}
@media(max-width:640px){
#syv{right:0;left:0;bottom:0;width:100%;transform:translateY(60px)}
#syv .sy-p{border-radius:26px 26px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -20px 60px #0007}
#syv .sy-ch span{padding:12px 15px}
}
@media(prefers-reduced-motion:reduce){#syv,#syv .sy-x,#syv .sy-b,#syv .sy-ok,#syv .sy-ck svg{transition:none!important;animation:none!important}#syv .sy-ck svg{stroke-dashoffset:0}}
</style>

<aside id="syv" role="dialog" aria-labelledby="syT" aria-hidden="true" hidden>
<div class="sy-p" tabindex="-1">
<button type="button" class="sy-x" id="syX" aria-label="Close survey"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M1.5 1.5l11 11M12.5 1.5l-11 11"/></svg></button>
<div class="sy-eb"><i></i>A quick survey</div>
<div class="sy-bar" id="syBar" aria-hidden="true"><b></b><b></b><b></b><b></b></div>
<div id="syBody" aria-live="polite"></div>
</div>
</aside>

<script>(function(){
var API='/api/survey',KEY='an_survey_v1',SNOOZE=14*864e5,D=document.documentElement;
var root=document.getElementById('syv');if(!root)return;
var P=root.querySelector('.sy-p'),body=document.getElementById('syBody'),bar=root.querySelectorAll('#syBar b'),X=document.getElementById('syX');
var Q=[
 {k:'src',t:'How did you find this site?',h:'Four quick questions. It takes under a minute.',o:['Google search','Social media','A friend or colleague','Somewhere else']},
 {k:'intent',t:'What brings you here today?',o:['Hiring a designer','Starting a project','Looking for inspiration','Just exploring']},
 {k:'rating',t:'How does the site feel to you?',r:1},
 {k:'note',t:'Anything I could do better?',h:'Optional. Add your email only if you would like a reply.',n:1}
];
var LAB=['','Needs work','Okay','Good','Great','Outstanding'];
var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.6 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9z"/></svg>';
var t0=Date.now(),A={},i=0,busy=false,open=false,finished=false,timer=0,force=/[?&]survey=1\b/.test(location.search);

function rd(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function wr(s){try{localStorage.setItem(KEY,JSON.stringify({s:s,t:Date.now()}))}catch(e){}}
function eligible(){if(force)return true;var s=rd();if(!s)return true;if(s.s==='done')return false;return Date.now()-s.t>SNOOZE}
function clear(){return !(document.querySelector('.fbm.on,#svDlg.on,.det.open')||D.classList.contains('rpl'))}
function raf2(fn){requestAnimationFrame(function(){requestAnimationFrame(fn)})}

function grab(){var n=body.querySelector('textarea[name=note]'),e=body.querySelector('input[name=email]');if(n)A.note=n.value;if(e)A.email=e.value}

function render(){
 var q=Q[i],h='<div class="sy-b">';
 for(var b=0;b<bar.length;b++)bar[b].classList.toggle('on',b<=i);
 h+='<h3 id="syT">'+q.t+'</h3>'+(q.h?'<p class="sy-h">'+q.h+'</p>':'');
 if(q.o){h+='<div class="sy-ch" role="radiogroup" aria-labelledby="syT">'+q.o.map(function(o){return '<label><input type="radio" name="'+q.k+'" value="'+o+'"'+(A[q.k]===o?' checked':'')+'><span>'+o+'</span></label>'}).join('')+'</div>'}
 if(q.r){h+='<div class="sy-st" id="syS" role="radiogroup" aria-labelledby="syT">';for(var s=1;s<=5;s++)h+='<button type="button" role="radio" data-v="'+s+'" aria-label="'+s+' out of 5, '+LAB[s]+'" aria-checked="'+(A.rating===s)+'"'+(A.rating>=s?' class="on"':'')+'>'+STAR+'</button>';h+='</div><div class="sy-rt" id="syR">'+(A.rating?LAB[A.rating]:'')+'</div>'}
 if(q.n){h+='<div class="sy-f"><input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><textarea name="note" maxlength="600" placeholder="A thought, a bug, a wish. Anything helps." aria-label="Your thoughts"></textarea><input type="email" name="email" maxlength="120" placeholder="Email (optional)" autocomplete="email" aria-label="Email, optional"></div><div class="sy-er" id="syE" role="alert"></div>'}
 else h+='<div class="sy-er" id="syE" role="alert"></div>';
 h+='<div class="sy-ft"><button type="button" class="sy-tx" id="syBack">'+(i?'Back':'Not now')+'</button>';
 h+=q.n?'<button type="button" class="sy-go" id="syGo"><span>Send</span><i aria-hidden="true">\u2192</i></button>':'<button type="button" class="sy-tx" id="syNext">'+(A[q.k]?'Next':'Skip')+'</button>';
 h+='</div></div>';
 body.innerHTML=h;
 if(q.n){body.querySelector('textarea').value=A.note||'';body.querySelector('input[name=email]').value=A.email||''}
}

function go(n){grab();i=Math.max(0,Math.min(Q.length-1,n));render()}
function hide(st){if(!open)return;open=false;root.classList.remove('on');root.setAttribute('aria-hidden','true');setTimeout(function(){if(!open)root.hidden=true},700);if(st)wr(st)}
function show(){if(open||finished)return;open=true;root.hidden=false;render();raf2(function(){root.classList.add('on');root.setAttribute('aria-hidden','false')})}
function err(m){var e=document.getElementById('syE');if(e)e.textContent=m||''}

function done(){
 finished=true;wr('done');
 for(var b=0;b<bar.length;b++)bar[b].classList.add('on');
 body.innerHTML='<div class="sy-ok" role="status"><div class="sy-ck"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M7 15.5l5.5 5.5L23 9.5"/></svg></div><h3>Thank you.</h3><p class="sy-h">Your answers help me make this site better.</p><div class="sy-ft" style="margin-top:14px"><button type="button" class="sy-tx" id="syClose">Close</button></div></div>';
 var c=document.getElementById('syClose');if(c){c.onclick=function(){hide()}}
 setTimeout(function(){hide()},4200)
}

function send(){
 if(busy)return;grab();err('');
 var note=(A.note||'').trim(),mail=(A.email||'').trim();
 if(!(A.src||A.intent||A.rating||note)){err('Answer at least one question, or choose Back.');return}
 if(mail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){err('That email does not look right.');var em=body.querySelector('input[name=email]');if(em){em.setAttribute('aria-invalid','true');em.focus()}return}
 var hp=body.querySelector('input[name=website]'),btn=document.getElementById('syGo');
 busy=true;if(btn){btn.disabled=true;btn.classList.add('ld')}
 var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
 var w=innerWidth;
 fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
  src:A.src||'',intent:A.intent||'',rating:A.rating||0,note:note,email:mail,hp:hp?hp.value:'',
  ref:ref,path:location.pathname,dev:w<700?'mobile':w<1100?'tablet':'desktop',lang:navigator.language||'',theme:D.getAttribute('data-theme')||'',secs:Math.round((Date.now()-t0)/1000)
 })}).then(function(r){if(!r.ok)throw 0;done()}).catch(function(){err('Could not send just now. Please try again.')}).then(function(){busy=false;if(btn){btn.disabled=false;btn.classList.remove('ld')}})
}

/* events */
function later(n,ms){var at=i;setTimeout(function(){if(open&&!finished&&i===at)go(n)},ms)}
function nx(){var b=document.getElementById('syNext');if(b)b.textContent='Next'}
body.addEventListener('change',function(e){var t=e.target;if(t&&t.type==='radio'){A[t.name]=t.value;nx()}});
body.addEventListener('click',function(e){
 var rd0=e.target.closest&&e.target.closest('.sy-ch input');
 if(rd0&&e.detail>0){A[rd0.name]=rd0.value;nx();later(i+1,260);return}
 var s=e.target.closest&&e.target.closest('#syS button');
 if(s){A.rating=+s.dataset.v;nx();var all=body.querySelectorAll('#syS button');for(var k=0;k<all.length;k++){all[k].classList.toggle('on',k<A.rating);all[k].setAttribute('aria-checked',String(k+1===A.rating))}document.getElementById('syR').textContent=LAB[A.rating];if(e.detail>0)later(i+1,420);return}
 if(e.target.closest('#syBack')){if(i)go(i-1);else hide('skip')}
 else if(e.target.closest('#syNext'))go(i+1);
 else if(e.target.closest('#syGo'))send()});
X.addEventListener('click',function(){if(finished)hide();else{grab();hide('skip')}});
root.addEventListener('keydown',function(e){if(e.key==='Escape'&&open){if(finished)hide();else{grab();hide('skip')}}});

/* timing: when the visitor reaches the last page (the Contact section at the bottom), only when they are looking at the page and nothing else is open */
var last=document.getElementById('contact'),reached=false;
function atEnd(){
 var de=document.documentElement,nearBottom=(innerHeight+(window.pageYOffset||de.scrollTop))>=de.scrollHeight-160;
 if(nearBottom)return true;
 if(!last)return false;
 var r=last.getBoundingClientRect();
 return r.top<innerHeight*0.35&&r.bottom>innerHeight*0.35}
var reachedAt=0;
function tick(){
 if(open||finished)return;
 /* shows right away at the last page; if something blocks it (another popup, hidden tab) it still opens within 30s of arriving */
 if(document.hidden||!clear()||(!atEnd()&&Date.now()-reachedAt<30000)){timer=setTimeout(tick,1000);return}
 show()}
function check(){
 if(reached||open||finished)return;
 if(atEnd()){reached=true;reachedAt=Date.now();clearTimeout(timer);tick()}}
if(eligible()){
 addEventListener('scroll',check,{passive:true});
 addEventListener('resize',check);
 check()}
})();</script>
<!-- ===== /Visitor survey ===== -->
</body></html>