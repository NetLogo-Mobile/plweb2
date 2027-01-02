import{Dr as e,Er as t,Tr as n,ur as r,wr as i}from"./index-BaaGMe_r.js";import{t as a}from"./system.config-BX4-Uh_E.js";var o={page:`_page_da849_1`,scene:`_scene_da849_7`,version:`_version_da849_14`},s=`<!doctype html>
<html lang="{{lang}}">
<!-- Adapted from Ice Cube’s https://github.com/icecube553511/plweb/blob/0f463369236dea8a69cd79fa20377be5b569f5d2/index.html -->
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#f9f9f7">
<title>{{title}}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23121619' d='M2 3h4v4h4v4h12V7h4V3h4v23h-4v3H6v-3H2z'/%3E%3Cpath fill='white' d='M8 15h4v6H8zm12 0h4v6h-4z'/%3E%3C/svg%3E">
<style>
*{box-sizing:border-box}
:root{--ink:#16181a;--paper:#fafaf8;--mono:Consolas,'Courier New',monospace;--sans:'Helvetica Neue',Arial,'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif}
html,body{margin:0;width:100%;height:100%;overflow:hidden;overscroll-behavior:none;background:#0c2850;color:var(--ink);font-family:var(--sans);-webkit-text-size-adjust:100%}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button:focus-visible{outline:2px solid #4c8ade;outline-offset:4px}
svg{display:block;flex:none}
.symbols{position:absolute}
h1,p{margin:0}
[hidden]{display:none!important}
.brand{display:inline-flex;align-items:center;gap:.52em;color:var(--ink);font-size:20px;line-height:1}
.cat{width:1.28em;height:1em}
.type{width:4.22em;height:1em;position:relative;top:.085em}
.arrow{width:1.25em;height:1.25em;transform:rotate(-90deg);transition:translate .2s}
#poster,#train,#home{position:fixed;inset:0;overflow:hidden;width:100%;height:100%}
#home{outline:0;visibility:hidden}
#home.on{visibility:visible}
#night{display:block;width:100%;height:100%;cursor:crosshair;touch-action:manipulation;transform-origin:50% 65%}
.station{
  position:absolute;top:43%;left:0;right:0;transform:translateY(-50%);pointer-events:none;
  color:#fff;text-align:center;text-shadow:0 2px 10px #071c4199,0 0 28px #0c224c80;
  opacity:0;translate:0 9px
}
#home.on:not([inert]) .station{opacity:1;translate:0 0;transition:opacity .6s ease-out,translate .85s cubic-bezier(.2,.74,.22,1)}
.next-stop{display:flex;align-items:center;justify-content:center;font:600 clamp(12px,min(1.22vw,2.6vh),24px)/1.3 var(--mono);letter-spacing:.1em;color:#e3efff}
.next-stop:before,.next-stop:after{content:'';width:3em;height:1px;margin:0 1em;background:linear-gradient(90deg,transparent,#e3efffc9)}
.next-stop:after{transform:rotate(180deg)}
.station h2{margin:.38em 0 .32em;font:700 min(8.8vw,8.4vh,112px)/1.35 'Noto Serif SC','Source Han Serif SC','Songti SC',SimSun,serif;letter-spacing:.045em}
.event{font-size:clamp(12px,min(3.85vw,3.15vh),30px);letter-spacing:.055em;line-height:1.7;color:#eaf3ff}
.event strong{font-weight:650;color:#fff1c9}
@media(min-aspect-ratio:1/1){
  .station h2{font-size:min(4.8vw,8.4vh,112px)}
  .event{font-size:clamp(12px,min(1.68vw,3.15vh),30px)}
}
#poster{z-index:1;background:var(--paper);user-select:none;isolation:isolate;touch-action:manipulation;cursor:pointer;--top:79.9%;--foot:55%}
#train{z-index:2;pointer-events:none}
.figure{position:absolute;bottom:0;left:56.5%;translate:-50% 0;height:min(98%,72vw);aspect-ratio:1;pointer-events:none}
.figure canvas,.screen,.black-field{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
/* Keep the ink underneath. The paper, print, type and moving strips are
   revealed together through one soft mask in screen coordinates. */
.print-scene{position:absolute;inset:0;isolation:isolate;background:var(--paper);visibility:hidden}
:is(.scan,.ready) .print-scene{visibility:visible}
.scan .print-scene{
  pointer-events:none;
  --wipe:linear-gradient(270deg,#000 calc(var(--edge) - 6%),#000e calc(var(--edge) - 3%),#0002 calc(var(--edge) + 3%),transparent calc(var(--edge) + 6%));
  -webkit-mask-image:var(--wipe);mask-image:var(--wipe)
}
/* Two broad, faint reflections with no line down the middle. */
#poster.scan:after{
  content:'';position:absolute;top:0;bottom:0;left:calc(100% - var(--edge));width:24%;translate:-50% 0;pointer-events:none;
  background:radial-gradient(ellipse 44% 66% at 47% 40%,#ffffff2e,transparent),radial-gradient(ellipse 42% 57% at 56% 68%,#b4d4ef20,transparent);
  transform:skewX(var(--lean));opacity:var(--glint)
}
.screen{background:radial-gradient(circle,#17181c30 .85px,transparent 1px) 0 0/5px 5px;mask-image:linear-gradient(112deg,transparent 6%,#000 35%,transparent 62%);clip-path:polygon(0 28%,72% 3%,52% 64%,0 84%)}
.numbers{position:absolute;left:4.7%;top:15%;height:40.5%;width:min(34.5vw,65vh);color:#d9dad8}
.numbers svg{width:100%;height:100%}
.ready:not(.skip) .numbers{animation:unmask .24s .045s steps(11,end) both}
.ready:not(.skip) .screen{animation:stock .3s cubic-bezier(.17,.77,.2,1)}
@keyframes stock{from{opacity:0;transform:translate(12%,-4%)}}
@keyframes unmask{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
.black-field{clip-path:polygon(var(--top) 0,100% 0,100% 100%,var(--foot) 100%);background:linear-gradient(116deg,#383a40 44%,#202227 64%,#0c0d10 92%)}
.black-field:before,.black-field:after{content:'';position:absolute;inset:0}
.black-field:before{clip-path:polygon(80.25% 0,81.05% 0,56.15% 100%,55.35% 100%);background:linear-gradient(90deg,#f5f5f4,#fff)}
.black-field:after{clip-path:polygon(80.32% 0,80.75% 0,55.85% 100%,55.42% 100%);background:#aaa}
.black-field .sheen{position:absolute;inset:0;background:repeating-linear-gradient(112deg,transparent 0 9vw,#ffffff08 9vw 11vw,transparent 11vw 11.4vw,#ffffff0c 11.4vw 11.5vw,transparent 11.5vw 15vw)}
.ready .sheen{animation:slip 3.4s linear infinite}
@keyframes slip{to{background-position:-32.36vw 0}}
/* Only the patterns move; the diagonal and portrait keep their registration. */
.track{position:absolute;top:66.1%;width:100%;--tile:clamp(8px,1.22vw,4vh);--pair:calc(2 * var(--tile));--split:67%;transform-origin:left top;transform:skewY(var(--slope,-11deg))}
.ready:not(.skip) .track{animation:unmask .28s .04s cubic-bezier(.17,.77,.2,1) both}
.track{height:calc(5 * var(--tile));margin-top:calc(-1.6 * var(--tile))}
.belt,.checks,.rail-lines{position:absolute;left:0;width:100%;overflow:hidden}
.belt{top:0;height:calc(1.2 * var(--tile));background:linear-gradient(90deg,var(--ink) var(--split),var(--paper) var(--split))}
.belt:before,.checks:before,.rail-lines:after{content:'';position:absolute;inset:0;left:calc(-16 * var(--tile))}
.belt:before{background:repeating-linear-gradient(118deg,transparent 0 63%,#f8f8f8 63% 67%,transparent 67% 70%,#f8f8f8 70% 72%,transparent 72% 100%) 0 0 / calc(8 * var(--tile)) 100%;mix-blend-mode:difference}
.checks{top:calc(1.6 * var(--tile));height:var(--pair);background:var(--paper)}
.checks:before{background:conic-gradient(var(--ink) 25%,transparent 25% 50%,var(--ink) 50% 75%,transparent 75%) 0 0 / var(--pair) var(--pair)}
.rail-lines{top:calc(4 * var(--tile));height:calc(.52 * var(--tile));background:linear-gradient(90deg,var(--ink) var(--split),var(--paper) var(--split));clip-path:polygon(0 0,100% 0,100% 39%,0 39%,0 78%,100% 78%,100% 100%,0 100%)}
.rail-lines:after{background:linear-gradient(90deg,transparent 75%,#fff 75% 95%,transparent 95%) 0 0 / calc(14 * var(--tile)) 100%;mix-blend-mode:difference}
.ready .belt:before{--travel:calc(8 * var(--tile));animation:roll .68s linear infinite}
.ready .checks:before{--travel:var(--pair);animation:roll .38s linear infinite reverse}
.ready .rail-lines:after{--travel:calc(14 * var(--tile));animation:roll .84s linear infinite}
@keyframes roll{to{transform:translateX(var(--travel))}}
.stamp,.intro-copy,.vert{position:absolute;opacity:0;transition:opacity .2s,translate .29s cubic-bezier(.16,.8,.22,1)}
.stamp{top:4.9%;left:5.1%;font-size:clamp(16px,1.37vw,28px);translate:0 -15px}
.intro-copy{left:5.1%;bottom:5.4%;translate:0 22px;transition-delay:.06s}
.intro-copy h1{font-weight:800;font-size:clamp(32px,min(4.9vw,7.95vh),118px);letter-spacing:-.052em;line-height:1;transform:scaleX(1.02);transform-origin:left;margin:0 0 .23em -.042em;font-family:Arial,'Helvetica Neue',sans-serif;-webkit-text-stroke:.012em}
.intro-copy p{font-size:clamp(11px,min(1.07vw,1.98vh),23px);line-height:1.63;letter-spacing:.015em;font-weight:450}
#enter{font-size:clamp(11px,min(1vw,1.82vh),23px);font-weight:550;display:flex;align-items:center;justify-content:space-between;gap:2.2em;margin-top:1.04em;padding:.59em 1.15em;border:1.5px solid currentColor;box-shadow:2px 2px 0 var(--ink);transition:color .2s,background .2s,box-shadow .16s,transform .16s}
#enter{position:relative;overflow:hidden}
#enter:after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:currentColor;transform-origin:left;transform:scaleX(0)}
.ready:not(.scan) #enter:after{animation:depart var(--hold) linear forwards}
@keyframes depart{to{transform:scaleX(1)}}
#enter:hover{background:var(--ink);color:white;border-color:var(--ink)}
#enter:hover .arrow{translate:3px 0}
#enter:active{box-shadow:none;transform:translate(2px,2px)}
.vert{bottom:16%;right:2.8%;color:#fafaf9;writing-mode:vertical-rl;transform:rotate(180deg);translate:25px 0;font:900 clamp(15px,min(1.78vw,3.35vh),40px)/1 var(--mono);letter-spacing:.08em;-webkit-text-stroke:.04em;transition-delay:.07s}
.ready :is(.stamp,.intro-copy,.vert){opacity:1;translate:0 0}
.skip :is(.stamp,.intro-copy,.vert){transition:none}
@media(min-aspect-ratio:21/10){
  .figure{left:55%;height:99.2%}.numbers{width:34%}
  .intro-copy{bottom:4%}.intro-copy p{line-height:1.45}#enter{margin-top:.85em}
}
@media(max-aspect-ratio:8/5){
  .vert{bottom:77%;right:2.9%;font-size:min(1.85vw,2.55vh)}
}
@media(min-aspect-ratio:1001/1000) and (max-aspect-ratio:7/5){
  .figure{left:59.5%!important;height:min(94%,75vw)!important}
  .intro-copy{bottom:6.5%}
  .intro-copy h1{font-size:min(5.1vw,7vh)}
}
@media(max-aspect-ratio:13/10){
  .figure{left:57.5%;height:min(94%,80vw)}
  .intro-copy{bottom:5%;left:4.2%}
  .intro-copy h1{font-size:min(5vw,7.2vh)}
  .intro-copy p{font-size:clamp(11px,1.48vw,20px)}
  .numbers{height:min(40%,49vw);width:52vw}
}
@media(max-aspect-ratio:1/1){
  .figure{bottom:16%;height:min(82%,88vw);left:51%}
  .numbers{top:12%;left:4.2%;height:36%;width:53%}
  #poster{--top:85%;--foot:42%}
  .track{top:55.5%;--tile:clamp(8px,2.5vw,3vh);--split:55%}
  .black-field:after{display:none}
  .black-field:before{clip-path:polygon(85.7% 0,86.4% 0,43.4% 100%,42.7% 100%)}
  .intro-copy{left:0;right:0;bottom:0;height:16.1%;display:grid;padding:0 6%;grid-template-columns:1fr auto;grid-template-rows:1fr 1fr;align-items:center;background:var(--paper);border-top:2px solid var(--ink);column-gap:6px}
  .intro-copy h1{align-self:end;margin:0 0 .1em -.025em;font-size:min(8.3vw,5.6vh)}
  .intro-copy p{align-self:start;line-height:1.45;font-size:clamp(12px,1.7vw,18px)}
  .intro-copy br{display:none}
  #enter{grid-column:2;grid-row:1/3;margin:0;font-size:clamp(13px,1.85vw,18px);gap:1.5em}
  .vert{bottom:75%;right:3%;font-size:min(3.35vw,2.5vh)}
  .stamp{left:6%;top:4%}
}
@media(max-aspect-ratio:3/4){
  .figure{height:min(69%,99.5vw);left:50%;bottom:22%}
  .intro-copy{height:22.05%;padding:0 6.5% max(1.5vh,env(safe-area-inset-bottom))}
  .intro-copy br{display:block}
  .intro-copy h1{font-size:min(11.2vw,6.8vh);margin-bottom:.22em}
  .numbers{height:29%;width:76%;top:13%}
  .intro-copy p{font-size:clamp(13px,1.7vh,17px);line-height:1.6}
  #enter{padding:.85em 1.15em;gap:1.35em}
  .vert{bottom:75%}
}
@media(max-height:550px) and (orientation:landscape){
  .intro-copy{bottom:3.7%}
  .intro-copy h1{font-size:min(4.7vw,7.4vh);margin-bottom:.18em}
  .intro-copy p{font-size:min(1.49vw,2.55vh);line-height:1.35}
  #enter{margin-top:.79em;padding:.42em 1em;font-size:min(1.65vw,2.6vh)}
  .stamp{font-size:13px}
}
/* Keep longer translations clear of the portrait and the boarding button. */
html:is(:lang(en),:lang(fr),:lang(de)) .station h2{font-size:min(6.3vw,7.5vh,100px);text-wrap:balance}
html:is(:lang(en),:lang(fr),:lang(de)) .next-stop span{margin-left:.6em}
@media(max-aspect-ratio:1/1){
  .intro-copy{grid-template-columns:minmax(0,1fr) auto}
  #enter{white-space:nowrap}
  html:is(:lang(en),:lang(fr),:lang(de)) .intro-copy p{font-size:clamp(11px,3.2vw,16px);line-height:1.3}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none!important;animation:none!important}
}
</style>
</head>
<body>
<svg class="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="0" height="0">
<defs>
  <symbol id="cat" viewBox="0 0 26 20">
    <path fill="currentColor" fill-rule="evenodd" d="M0 0h4v2h2v2h2v2h10V4h2V2h2V0h4v16h-2v2h-2v2H4v-2H2v-2H0zm5 9v5h3V9zm13 0v5h3V9zm-7 6v2h4v-2z"/>
  </symbol>
  <symbol id="type" viewBox="0 0 76 18">
    <path fill="currentColor" fill-rule="evenodd" d="M0 4h11v2h2v6h-2v2H4v4H0zm4 3v4h5V7zm12-7h4v14h-4zm7 4h4v7h3V6h3v5h3V4h4v8h-2v2H25v-2h-2zm22 0h10v2h2v4H47v1h9v3H45v-2h-2V6h2zm2 3v1h6V7zm13-7h4v4h8v2h2v6h-2v2H60zm4 7v4h6V7z"/>
  </symbol>
  <symbol id="arrow" viewBox="0 0 24 24"><path d="M12 2v19m-7-7 7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>
</defs>
</svg>
<section id="poster" aria-label="{{poster}}">
  <div class="figure" aria-hidden="true"><canvas id="portrait"></canvas></div>
  <div class="print-scene">
    <div class="screen" aria-hidden="true"></div>
    <div class="numbers" aria-hidden="true">
      <svg viewBox="0 0 110 70" preserveAspectRatio="none" shape-rendering="crispEdges">
        <path fill="currentColor" d="M20 0h10v60H20zM10 10h10v10H10zM0 60h50v10H0zM70 0h30v10H70zM60 10h10v50H60zm40 0h10v50H100zM70 60h30v10H70z"/>
      </svg>
    </div>
    <div class="black-field" aria-hidden="true"><div class="sheen"></div></div>
    <div class="track" aria-hidden="true"><div class="belt"></div><div class="checks"></div><div class="rail-lines"></div></div>
    <div class="figure" aria-hidden="true"><canvas id="paint"></canvas></div>
    <div class="brand stamp" aria-label="plweb"><svg class="cat"><use href="#cat"/></svg><svg class="type"><use href="#type"/></svg></div>
    <div class="intro-copy">
      <h1>plweb</h1>
      <p>{{intro}}<br>{{interests}}</p>
      <button id="enter" type="button" disabled>{{enter}}<svg class="arrow"><use href="#arrow"/></svg></button>
    </div>
    <div class="vert" aria-hidden="true">OVERDRIVE</div>
  </div>
</section>
<main id="home" tabindex="-1" aria-label="{{instructions}}" inert>
  <canvas id="night" aria-hidden="true"></canvas>
  <div class="station">
    <p class="next-stop">{{nextStop}}<span>pltown</span></p>
    <h2>{{anniversary}}</h2>
    <p class="event">{{upcoming}}<strong>{{event}}</strong></p>
  </div>
</main>
<canvas id="train" aria-hidden="true" hidden></canvas>
<script>
/* The skyline is drawn once at pixel-art resolution. The lake samples its
   reflection a scanline at a time, without reading pixels back to the CPU. */
window.createNight = function createNight(canvas) {
  'use strict';
  const ctx = canvas.getContext('2d', {alpha:false});
  const town = document.createElement('canvas');
  const sky = town.getContext('2d', {alpha:false});
  const lake = document.createElement('canvas');
  const water = lake.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {floor,round,max,min,sin,cos,PI,pow,abs} = Math;
  let W=0,H=0,Y=0,d=0,phone=false,cssW=0,cssH=0,seed=0;
  let active=false,rain=true,req=0,last=0,t=0,flash=null;
  let stars=[],drops=[],rows=[],circles=[],flares=[],moonX,moonY;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const rnd=(a,b)=>floor(a+rand()*(b-a+1));
  const pick=a=>a[floor(rand()*a.length)];
  const sat=n=>max(0,min(n,1));
  const tau=2*PI;
  function dot(c,x,y,w,h,color) {
    c.fillStyle=color;
    c.fillRect(round(x),round(y),max(1,round(w)),max(1,round(h)));
  }
  function fade(c,a,b,stops) {
    const g=c.createLinearGradient(0,a,0,b);
    for(const [offset,color] of stops) g.addColorStop(offset,color);
    c.fillStyle=g;
    c.fillRect(0,a,W,b-a);
  }
  function glow(c,x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,color.slice(0,7)+'00');
    c.fillStyle=g;
    c.fillRect(x-r,y-r,2*r,2*r);
  }
  function starfield() {
    stars=[];
    const n=W*H/640;
    for(let i=0;i<n;i++) {
      const x=rnd(0,W),y=round(pow(rand(),1.22)*H*.55);
      const a=(.15+rand()*.75)*sat((.57-y/H)/.35);
      sky.globalAlpha=a;
      dot(sky,x,y,1,1,pick(['#aacafb','#f9fff9','#99dcff']));
      if (rand()<.09) stars.push({x,y,p:rand()*tau});
      if (rand()<.018 && y<H*.33) {
        glow(sky,x,y,7,'#63b8ff88');
        dot(sky,x,y-1,1,3,'#c2e8ffd7');
        dot(sky,x-1,y,3,1,'#dcffffd5');
      }
    }
    sky.globalAlpha=1;
  }
  function clouds() {
    // Tapered strips of high cirrus and near-horizon vapour.
    const n=round(W*H/9200);
    for(let k=0;k<n;k++) {
      const x=rnd(0,W),y=H*(.12+rand()*.48),s=rnd(25,100)*d;
      const edge=abs(x/W-.5)*2;
      const color=pick(['#b5e3ff','#5aaff5','#246dc4','#b3eaff']);
      for(let j=0;j<12;j++) {
        const dx=(rand()-.5)*s;
        const dy=(rand()+rand()-1)*9*d;
        const w=(1-abs(dy)/(9*d))*s*(rand()*.6+.15);
        sky.globalAlpha=(.035+rand()*.13)*(.45+edge*.7);
        dot(sky,x+dx-w*.5,y+dy,w,1,color);
        if(rand()>.6) dot(sky,x+dx+w*.53,y+dy,w*.18,1,color);
      }
    }
    sky.globalAlpha=1;
  }
  function moon() {
    moonX=round(W*.795);
    moonY=round(H*(phone ? .167 : .228));
    const r=round(min(H*.068,W*.064));
    glow(sky,moonX,moonY,r*3.9,'#97ceff36');
    glow(sky,moonX,moonY,r*1.5,'#cff9ff70');
    for(let y=-r;y<=r;y++) {
      const w=round(Math.sqrt((r+.25)**2-y*y));
      dot(sky,moonX-w,moonY+y,w*2+1,1,y>r*.4?'#fff9d8':'#fffde3');
    }
  }
  function districts() {
    flares=[];
    // Each row has a distinct silhouette, window density, and colour range.
    const layers=[
      ['#619ed9','#6eace2','#89bdeb','#c4efff',.223,.20,8,31],
      ['#366eac','#477eb4','#5e9bd8','#cbf4ff',.187,.25,7,25],
      ['#173f75','#234f88','#3768a6','#acedff',.164,.26,6,22],
      ['#091d44','#0c2857','#1a3f72','#beebff',.137,.30,6,26],
      ['#06152f','#091b38','#13325d','#e5f9ff',.069,.22,9,33]
    ];
    const scale=phone ? .76 : 1;
    for(let i=0;i<layers.length;i++) {
      const [base,face,side,light,height,density,narrow,wide]=layers[i];
      const sx=max(.78,d*.94);
      for(let x=-rnd(6,28);x<W;x+=rnd(0,5)) {
        const w=round(rnd(narrow,wide)*sx);
        const u=x/W;
        // A valley below the title, with a few taller towers on each side.
        const profile=.65+.32*abs(2*u-1)+.11*sin(u*18-1)+.055*cos(u*48);
        const h=max(4,round(H*height*profile*(.25+pow(rand(),1.25)*.78)*scale));
        const y=Y-h;
        const color=rand()<.64?base:face;
        const sxw=rnd(1,max(2,w*.28));
        const dirs=rand()>.5;
        const edge=dirs?x:x+w-sxw;
        const step=rnd(1,max(2,w*.26));
        const parapet=rand()<.5?rnd(1,4):0;
        dot(sky,x,y,w,h,color);
        dot(sky,edge,y,sxw,h,side);
        if(parapet) {
          dot(sky,x+step,y-parapet,w-step*2,parapet,color);
          dot(sky,x+step,y-parapet,w-step*2,1,side);
        }
        if(rand()<.69) {
          const offset=x+rnd(1,w-4),antenna=rnd(2,8);
          dot(sky,offset,y-antenna,1,antenna,color);
          if(rand()<.2 && h>H*.1) {
            dot(sky,offset,y-antenna,1,1,'#ffdce6');
            flares.push([offset,y-antenna]);
          }
          if(rand()<.43) dot(sky,offset-1,y-antenna+1,3,1,color);
        }
        if(w>12 && rand()<.58) {
          dot(sky,x+2,y-parapet-2,rnd(2,5),2,color);
          dot(sky,x+w-6,y-parapet-rnd(0,2),3,2,color);
        }
        const stepX=rnd(3,5),stepY=rnd(3,5),ww=rand()<.6?2:1;
        const rowWindows=rand()<.15;
        for(let wy=y+2;wy<Y-1;wy+=stepY) {
          const litFloor=rowWindows && rand()<.2;
          for(let wx=x+1;wx<x+w-1;wx+=stepX) {
            if(!litFloor && rand()>density) continue;
            const bright=rand()>.6;
            const hue=rand()<.044 && i>1?'#ffe6ae':light;
            sky.globalAlpha=bright ? .95 : .3+rand()*.35;
            dot(sky,wx,wy,ww,1,hue);
            if (bright && i>1 && rand()<.09) glow(sky,wx+1,wy,4,'#9edcff83');
          }
        }
        sky.globalAlpha=1;
        x+=w;
      }
      if(i<2) fade(sky,Y-H*.23,Y,[[0,'#86c4fc00'],[.68,'#a6dbff64'],[1,'#9ccdf280']]);
    }
    dot(sky,0,Y-2,W,2,'#051327');
    for(let i=0;i<W/10;i++) {
      const x=rnd(0,W),y=Y-rnd(2,5);
      if(i%4===0) glow(sky,x,y,4,'#72c9ff6b');
      dot(sky,x,y,rnd(1,3),1,pick(['#779bd4','#abdfff','#ffe7b7','#4170b3']));
    }
  }
  function wires() {
    const x0=round(W*(phone ? .068 : .128)),top=round(H*(phone ? .124 : .148));
    const sep=H*(phone ? .039 : .051),p=round((phone?3:4)*d);
    const color='#081a36';
    const end=phone ? .76 : .714;
    const right=round(W*end);
    const span=right-x0;
    dot(sky,x0-floor(p/2),top,p,Y-top,color);
    dot(sky,x0+floor(p/2),top+1,1,Y-top-1,'#29527c');
    dot(sky,x0-floor(p/2)-1,top,p+2,2,'#102445');
    // Real power cables share a pole but sag by slightly different amounts.
    for(let i=0;i<3;i++) {
      const y0=round(top+H*.037+i*sep);
      const cross=round(14*d);
      dot(sky,x0-cross,y0,cross*2,2,color);
      for(let s of [-1,1]) {
        const x=x0+s*round(cross*.73);
        dot(sky,x,y0-4,2,4,color);
        dot(sky,x-1,y0-3,4,1,color);
        dot(sky,x0+s*3-1,y0+3,3,1,color);
        dot(sky,x0+s*5-1,y0+2,3,1,color);
      }
      for(let x=0;x<=right;x++) {
        const z=(x-x0)/span;
        const target=(phone ? .081 : .097)*H+i*sep*.14;
        const sag=(phone ? .062 : .044)*H*(1+i*.115);
        const y=y0-3+(target-y0+3)*z+4*sag*z*(1-z);
        sky.globalAlpha=.95*sat((1-z)*3.5);
        dot(sky,x,y,1,1,color);
        if(rand()<.014) dot(sky,x,y+1,1,1,'#94dafd');
      }
      sky.globalAlpha=1;
    }
  }
  function paint() {
    seed=834659;
    town.width=W;town.height=Y;
    lake.width=W;lake.height=H-Y;
    fade(sky,0,Y,[[0,'#091633'],[.22,'#102e61'],[.46,'#114d8b'],[.62,'#1166ac'],
      [.78,'#5199df'],[.91,'#a1cff6'],[1,'#7dbbfc']]);
    glow(sky,W*.32,Y*.79,H*.82,'#1386e43e');
    starfield(); clouds(); moon(); districts(); wires();
    fade(water,0,H-Y,[[0,'#154e8c3b'],[.42,'#1457a496'],[.78,'#0b3477e1'],[1,'#081f50fa']]);
    for(let i=0;i<W*.43;i++) {
      const x=rnd(0,W),y=rnd(0,H-Y);
      dot(water,x,y,rnd(1,13),1,pick(['#1d477f18','#b7faff11','#a2dbff12']));
    }
    // Grain is baked into the painted layers rather than recalculated per frame.
    const tile=document.createElement('canvas');
    tile.width=tile.height=97;
    const dust=tile.getContext('2d');
    for(let i=0;i<1010;i++) dot(dust,rnd(0,96),rnd(0,96),1,1,rand()<.52?'#f0f8ff08':'#0711320b');
    sky.fillStyle=sky.createPattern(tile,'repeat');
    sky.fillRect(0,0,W,Y);
    rows=Array.from({length:H-Y},(_,j)=>({
      a:rand()*3-1.5,b:rand()*tau,c:rand()*1.5+.8,
      stretch:round(Y-1-j*1.15)
    }));
    drops=Array.from({length:round(W*H/1020)},()=>({
      x:rand(),y:rand(),v:.5+rand()*.68,layer:rnd(0,2)
    }));
    circles=[]; flash=null;
  }
  function reflect() {
    const n=H-Y;
    for(let j=0;j<n;j++) {
      const row=rows[j],f=j/n;
      const shift=round((.5+5.2*f)*(sin(j*.63+t*1.92)+row.a+cos(j*.22-t*.92)+sin(row.b+t*row.c)));
      const sy=row.stretch+round((1+2*f)*cos(j*.33+row.b+t*1.1));
      const cut=min(Y-1,max(0,sy));
      const gap=abs(shift);
      ctx.drawImage(town,0,cut,W,1,shift,Y+j,W,1);
      if(gap) ctx.drawImage(town,shift>0?0:W-gap,cut,gap,1,shift>0?0:W-gap,Y+j,gap,1);
    }
    ctx.drawImage(lake,0,Y);
    // A slight band of moonlight rests on the ripples.
    for(let i=0;i<47;i++) {
      const j=(i*47+13)%n;
      const x=moonX+(sin(i*3.3+t*.54)+cos(i*7.04))*(.02+j/n*.044)*W;
      ctx.globalAlpha=.045+.038*cos(i*1.23+t*1.6);
      dot(ctx,x,Y+j,round(d*6)+i%7,1,'#b6edff');
    }
    ctx.globalAlpha=1;
  }
  function rainfall() {
    const colors=['#aeceff3f','#bee8ff66','#d6efff82'];
    for(const drop of drops) {
      const z=drop.layer;
      const offset=t*drop.v*(.57+.1*z);
      const y=round((drop.y+offset)%1*(H+10))-7;
      const x=round(((drop.x+1000-offset*.035*H/W)%1)*W);
      const h=round((2+z*1.9)*d*drop.v);
      dot(ctx,x,y,1,h,colors[z]);
      if(z===2) dot(ctx,x-1,y+h,1,2,'#c8ebff47');
    }
  }
  function ring(x,y,r,a) {
    ctx.strokeStyle='#c4f6ff';
    ctx.globalAlpha=a;
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.ellipse(x,y,r,r*.216,0,0,tau);
    ctx.stroke();
    ctx.globalAlpha=1;
  }
  function ripples() {
    ctx.save();
    ctx.beginPath();ctx.rect(0,Y,W,H-Y);ctx.clip();
    if(rain) {
      for(let i=0;i<W/36;i++) {
        const p=(t*.91+rows[i%rows.length].b)%1;
        const cycle=floor(t*.91+rows[i%rows.length].b);
        const x=(i*179+cycle*91)%W,y=Y+((i*67+cycle*29)%(H-Y));
        ring(x,y,(2+p*10)*d,.23*(1-p));
      }
    }
    for(let i=circles.length-1;i>=0;i--) {
      const c=circles[i],age=(t-c.start)/(motion.matches ? .63 : 1.6);
      if(age>1) {circles.splice(i,1);continue}
      for(let k=0;k<4;k++) {
        const p=age-k*.105;
        if(p<=0) continue;
        const r=3+(1-(1-p)**1.65)*min(W*.28,H*.21);
        ring(c.x,c.y,r,(1-age)**.92*(.89-k*.085));
        ring(c.x,c.y+1,r*.95,(1-age)*.26);
      }
    }
    ctx.restore();
  }
  function fracture(x0,y0,x1,y1,bend,points) {
    const path=new Path2D();
    path.moveTo(x0,y0);
    function split(ax,ay,bx,by,amp) {
      if(by-ay<5) {
        path.lineTo(bx,by);
        if(points) points.push([bx,by]);
        return;
      }
      const x=(ax+bx)*.5+(Math.random()-.5)*amp,y=(ay+by)*.5;
      split(ax,ay,x,y,amp*.63);
      split(x,y,bx,by,amp*.63);
    }
    split(x0,y0,x1,y1,bend);
    return path;
  }
  function strike(x,y) {
    const xe=x+(Math.random()-.5)*W*.06;
    const y1=min(Y-3,max(y+3,Y-rnd(2,round(H*.052))));
    const points=[];
    const main=fracture(xe,-2,x,y,min(y*.23,H*.087),points);
    if(y1>y) main.addPath(fracture(x,y,x+(Math.random()-.5)*W*.055,y1,(y1-y)*.13,points));
    const branches=new Path2D();
    for(let i=0;i<3;i++) {
      const from=.22+i*.22;
      const spread=(i===1?-1:1)*H*(.045+Math.random()*.046);
      const [x0,y0]=points[floor(from*points.length)];
      branches.addPath(fracture(x0,y0,x0+spread,y0+H*.105,H*.038));
    }
    flash={x,y,start:t,main,branches};
  }
  function lightning() {
    if(!flash) return;
    const age=t-flash.start;
    if(age>.68) {flash=null;return}
    const a=motion.matches ? .42*sat(1-age/.68) : pow(1-age/.68,1.52);
    ctx.save();
    ctx.globalAlpha=a;
    dot(ctx,0,0,W,H,'#c0edff40');
    glow(ctx,flash.x,Y*.5,H*.78,'#beeaff77');
    glow(ctx,flash.x,flash.y,H*.12,'#f1ffff9f');
    ctx.lineJoin='round';
    ctx.strokeStyle='#b7e8ff61';
    ctx.lineWidth=4*d;
    ctx.stroke(flash.main);
    ctx.lineWidth=max(1.18,1.45*d);
    ctx.strokeStyle='#f3ffff';
    ctx.stroke(flash.main);
    ctx.lineWidth=.7*d;
    ctx.strokeStyle='#c1f2ffb8';
    ctx.stroke(flash.branches);
    ctx.restore();
  }
  function frame() {
    ctx.drawImage(town,0,0);
    for(const s of stars) {
      const a=sin(t*1.13+s.p);
      if(a>.3) {
        ctx.globalAlpha=a-.27;
        dot(ctx,s.x,s.y,1,1,'#f0fcff');
      }
    }
    ctx.globalAlpha=1;
    if(sin(t*2.75)>.48) for(const [x,y] of flares) dot(ctx,x,y,1,1,'#ff897d');
    reflect();
    ripples();
    if(rain) rainfall();
    lightning();
  }
  function schedule() {
    if(!req && active && W && (!motion.matches || flash || circles.length)) req=requestAnimationFrame(tick);
  }
  function tick(now) {
    req=0;
    if(!active) return;
    const delta=now-last;
    if(delta>=15.7 || !last) {
      t+=last?min(.064,delta/1000):0;
      last=now;
      frame();
    }
    schedule();
  }
  function resize() {
    // The train temporarily scales the canvas. Use its layout size for later clicks.
    if(!canvas.clientWidth || !canvas.clientHeight) return;
    cssW=canvas.clientWidth;cssH=canvas.clientHeight;
    const res=min(1.25,1180/cssW,640/cssH,max(.66,480/Math.min(cssH,cssW)));
    const w=max(8,round(cssW*res)),h=max(8,round(cssH*res));
    if(W===w && H===h) {
      // A static replay has no animation tick to clear the previous lightning.
      if(motion.matches) frame();
      schedule();
      return;
    }
    W=canvas.width=w; H=canvas.height=h;
    ctx.imageSmoothingEnabled=false;
    canvas.style.imageRendering='pixelated';
    phone=W<H;
    Y=round(H*(phone ? .72 : .73));
    d=max(.68,min(1.34,H/(phone?650:465),W/(phone?350:790)));
    paint();
    frame();
    schedule();
  }
  return {
    resize,
    start() {
      active=true;last=0;
      resize();
      schedule();
    },
    stop() {
      active=false;
      cancelAnimationFrame(req);
      req=0; last=0; flash=null; circles=[];
    },
    setRain(on) {
      rain=!!on;
      if(W) frame();
      schedule();
    },
    interact(x,y) {
      if(!W) return;
      x=round(x*W/cssW);y=round(y*H/cssH);
      if(y<Y) strike(x,y);
      else {
        if(circles.length>10) circles.shift();
        circles.push({x,y,start:t-.025});
      }
      frame();
      schedule();
    }
  };
};

// One layered, pixel-drawn carriage. Transparent panes let the two scenes
// crossfade through the train while its metalwork covers the rest of the page.
window.createTrain = function createTrain(canvas) {
  const screen = canvas.getContext('2d');
  const TW = 1024, TH = 512;
  let car = null, w = 1, h = 1, count = 1, span = 1;

  function paintCar() {
    car = document.createElement('canvas');
    car.width = TW;
    car.height = TH;
    const c = car.getContext('2d');
    const box = (x, y, width, height, fill) => {
      c.fillStyle = fill;
      c.fillRect(x, y, width, height);
    };
    const grad = (x1,y1,x2,y2,stops) => {
      const g = c.createLinearGradient(x1,y1,x2,y2);
      for (const [at, color] of stops) g.addColorStop(at, color);
      return g;
    };
    const v = (y1,y2,...stops) => grad(0,y1,0,y2,stops);
    const u = (x1,x2,...stops) => grad(x1,0,x2,0,stops);
    const edge = (x,y,runs,height) => {
      for (const [width,color] of runs) {
        box(x,y,width,height,color);
        x += width;
      }
    };
    const glow = (x,y,width,height,color,blur) => {
      c.save();
      c.shadowBlur = blur;
      c.shadowColor = color;
      box(x,y,width,height,color);
      c.restore();
    };
    const screw = (x,y) => {
      box(x-2,y-1,4,4,'#06142a');
      box(x-1,y-1,2,3,'#226099');
      box(x-1,y-1,2,1,'#71add0');
    };
    let seed = 70125;
    const random = () => ((seed=(1664525*seed+1013904223)>>>0) / 4294967296);

    // Chassis, wheel shadows, ventilation grilles and rail.
    box(0,0,TW,TH,'#040e21');
    box(0,438,TW,74,v(438,512,[0,'#020815'],[.52,'#08132b'],[1,'#020818']));
    for(const [x,width] of [[27,206],[273,53],[421,183],[679,56],[766,222]]) {
      box(x-3,457,width+6,47,'#020b1b');
      box(x,458,width,42,v(458,500,[0,'#071933'],[.45,'#122b4b'],[1,'#071730']));
      box(x+1,461,width-2,1,'#285483');
      box(x+width-7,463,3,32,'#061730');
      for(let j=0;j<10;j++){
        box(x+7,466+j*3,Math.floor(width*.6),1,'#040f23');
        box(x+7,467+j*3,Math.floor(width*.6),1,'#3c63882e');
      }
      screw(x+width-14,468);
      screw(x+width-14,489);
    }
    box(0,502,TW,1,'#102949');
    box(0,506,TW,3,'#050d1d');
    box(0,509,TW,1,'#173456');
    box(0,442,TW,6,'#030e23');
    box(0,448,TW,2,'#1a4165');
    for(let x=0;x<TW;x+=16)box(x,453,8,1,'#4579a6');

    // Night-blue skins, folded roof and blue enamel band.
    box(0,0,TW,441,v(0,441,[0,'#0a1a39'],[.08,'#08213e'],[.28,'#103c64'],
      [.47,'#195488'],[.68,'#0b345a'],[.85,'#0c3967'],[1,'#081e39']));
    box(0,0,TW,440,u(0,TW,[0,'#060f269c'],[.14,'#3269a423'],[.34,'#020e284d'],
      [.54,'#2676ac36'],[.75,'#020d2b30'],[1,'#1168ae30']));
    box(0,2,TW,8,'#3a7493');
    box(0,3,TW,4,'#255078');
    box(0,10,TW,2,'#07132c');
    box(0,12,TW,7,'#0d2644');
    box(0,19,TW,2,'#6096bf');
    box(0,21,TW,1,'#a7d9f5');
    box(0,23,TW,9,'#041832');
    box(0,33,TW,42,'#05152a8c');
    box(0,76,TW,2,'#467ca4');
    box(0,78,TW,4,'#08203c');
    box(0,319,TW,3,'#02102b');
    box(0,322,TW,39,v(322,361,[0,'#4db9ff'],[.055,'#1785f2'],[.88,'#0b75e4'],[1,'#0766d7']));
    box(0,323,TW,1,'#b1e1ff77');
    box(0,361,TW,5,'#042240');
    box(0,366,TW,6,'#168eec');
    box(0,367,TW,1,'#3fb5ff');
    box(0,372,TW,1,'#063060');
    box(0,375,TW,6,'#0075cd26');
    box(0,424,TW,1,'#4e7eac');
    box(0,425,TW,1,'#031630');
    box(0,438,TW,3,'#031022');

    // Hanging straps inside each cabin. Stair steps retain the pixel motif.
    function strap(x,y) {
      box(x-3,y,6,5,'#060e22');
      box(x-1,y+4,3,19,'#041027');
      box(x-2,y+4,1,18,'#39648b');
      box(x-3,y+19,7,5,'#051328');
      box(x-1,y+20,3,2,'#274969');
      for(let i=0;i<7;i++){
        box(x-2-i,y+23+i*2,3,2,'#071128');
        box(x+i,y+23+i*2,3,2,'#040e21');
        box(x-3-i,y+23+i*2,1,2,'#4989ad99');
      }
      box(x-9,y+37,18,3,'#040d20');
      box(x-8,y+40,16,1,'#7dc3ed99');
    }
    function pane(x,y,width,height,cabin) {
      // Two-piece steel reveal, rubber seal and ambient occlusion.
      box(x-8,y-8,width+16,height+17,'#174976');
      box(x-7,y-7,width+14,height+15,'#020f23');
      box(x-5,y-5,width+10,height+11,'#0b1f40');
      box(x-3,y-2,width+6,height+5,'#020a1a');
      box(x-6,y+height+7,width+12,1,'#3777af');
      box(x-8,y-4,1,height+8,'#20547b');
      box(x+width+7,y-3,1,height+8,'#3d769f');
      c.save();
      c.beginPath();
      c.rect(x,y,width,height); c.clip();
      c.clearRect(x,y,width,height);
      box(x,y,width,height,v(y,y+height,[0,'#020e23ef'],[.12,'#052a54b3'],
        [.37,'#1353967d'],[.64,'#4b98e162'],[.88,'#15589168'],[1,'#0721449b']));
      box(x,y,width,height,u(x,x+width,[0,'#02132a77'],[.06,'#2a639317'],
        [.53,'#418ff50b'],[.94,'#1865ab18'],[1,'#05182e9f']));
      if(cabin) {
        box(x,y+1,width,4,'#05152c');
        box(x,y+5,width,2,'#6da8c688');
        box(x,y+7,width,5,'#05234655');
        for(let i=0;i<3;i++)strap(x+42+i*77,y+4);
        box(x,y+height-7,width,7,'#040c20');
        for(let i=0;i<4;i++){
          const sx=x+6+61*i, sy=y+height-26;
          box(sx+3,sy,48,2,'#3678ae');
          box(sx+1,sy+2,52,2,'#0c2a51');
          box(sx,sy+4,54,23,v(sy,sy+27,[0,'#112b51'],[1,'#04132c']));
          box(sx+1,sy+6,2,15,'#1d4674');
          box(sx+52,sy+6,2,20,'#020e24');
          box(sx+5,sy+1,38,1,'#5a8fbd');
        }
      }
      // Dim slanted reflections in the glass, sash and small droplets.
      const pivot=x+Math.round(width*.37);
      box(x,y,width,height,grad(pivot-48,y,pivot+132,y+83,[
        [0,'#c9ecff00'],[.35,'#c9ecff00'],[.353,'#d7f8ff18'],[.49,'#d7f8ff05'],
        [.52,'#d7f8ff00'],[.56,'#d7f8ff00'],[.563,'#d7f8ff12'],[.59,'#d7f8ff09'],[.592,'#d7f8ff00']]));
      for(let i=0;i<width*.26;i++){
        const dx=x+Math.floor(random()*width),dy=y+Math.floor(random()*height);
        if(i%6===0)box(dx,dy-7,1,8,'#b2e4ff38');
        box(dx,dy,1,2,'#b9e7ff61');
        box(dx,dy+2,1,1,'#0010334d');
      }
      box(x+2,y,1,height,'#89cdff56');
      box(x+5,y,1,height,'#79c2ff21');
      box(x+width-3,y,2,height,'#0b194451');
      box(x+2,y+height-2,width-4,1,'#70a4d14d');
      c.restore();
      const ly = y-13;
      box(x-4,ly-4,width+8,9,'#040e21');
      glow(x+5,ly-1,width-10,4,'#ffc66d8f',13);
      box(x+5,ly+1,width-10,3,'#ffdfa3');
      box(x+7,ly,width-14,2,'#fff9d2');
      box(x+8,ly+5,width-16,1,'#ffeca663');
    }
    pane(53,106,248,201,true);
    pane(713,106,248,201,true);

    // Double sliding doors have their own slightly paler metal skin.
    for (let j=0;j<2;j++) {
      const x=351+j*156;
      box(x,31,156,410,'#14649d26');
      box(x+2,34,152,405,u(x,x+155,[0,'#030f2899'],[.05,'#368fd433'],
        [.45,'#3284c430'],[.82,'#146ba634'],[1,'#040e2a65']));
      box(x,30,156,3,'#020c1f');
      box(x+2,34,153,1,'#4686af');
      box(x,438,156,3,'#020f25');
      box(x+4,317,150,1,'#3277ad');
      box(x+4,410,147,23,'#11325a');
      for(let k=0;k<4;k++){
        box(x+12,414+k*4,132,2,'#031730');
        box(x+12,416+k*4,132,1,'#1d4b76');
      }
      pane(x+20,115,116,180,false);
      for(const p of [x+12,x+144]){
        screw(p,42); screw(p,401);
      }
      box(x+34,35,1,64,'#66a9d756');
      box(x+34,303,1,107,'#88c7f638');
    }
    for(const x of [348,504,660]) {
      edge(x,32,[[1,'#427fb1'],[2,'#020b20'],[2,'#061a32'],[1,'#326991']],408);
    }

    // Amber destination display, hand-set 5x7 dot matrix.
    const font = {
      '0':[14,17,19,21,25,17,14], '7':[31,1,2,4,8,8,8],
      'p':[0,0,30,17,17,30,16], 'l':[12,4,4,4,4,4,14],
      'w':[0,0,17,17,21,21,10], 'e':[0,0,14,17,31,16,15],
      'b':[16,16,30,17,17,17,30]
    };
    box(52,34,250,39,'#173654');
    box(53,35,248,36,'#020b19');
    box(55,37,244,31,'#060f1a');
    box(53,70,248,1,'#285887');
    for(let i=0;i<76;i++)for(let j=0;j<7;j++)box(63+3*i,42+3*j,2,2,'#5b48322b');
    box(73,37,186,31,u(73,259,[0,'#e3961b00'],[.19,'#eb9f2214'],[.81,'#eb9f2214'],[1,'#e3961b00']));
    let dx=102;
    c.save();
    c.shadowBlur=4;
    c.shadowColor='#ffac38';
    for(const char of '07 plweb'){
      if(char!==' '){
        font[char].forEach((row,j)=>{
          for(let i=0;i<5;i++) if(row & (16>>i))box(dx+3*i,42+j*3,2,2,'#ffedac');
        });
      }
      dx+=19;
    }
    c.restore();
    // Illuminated route diagram above the second pane.
    box(706,48,256,5,'#0464ad46');
    box(710,49,248,2,'#6cc6ff');
    for(let j=0;j<9;j++){
      const x=711+31*j;
      box(x-4,46,8,8,'#082441');
      glow(x-3,47,6,6,j===6?'#ffd583':'#9fdfff',j===6?12:5);
      box(x-2,48,4,4,j===6?'#ffeda0':'#2c82bf');
      box(x-5,59,10,1,'#4c86aa');
      box(x-2,62,5,1,'#295d85');
    }

    // Stencilled fleet marks and small metallic data plate.
    c.font='900 24px Consolas, monospace';
    c.fillStyle='#9ed3ea';
    c.fillText('PW',49,407);
    c.font='bold 12px Consolas, monospace';
    c.fillStyle='#7caed1';
    c.fillText('07  –  021',94,406);
    box(248,384,47,15,'#091a31');
    box(249,385,45,13,'#839eb6');
    for(let i=0;i<14;i++)box(252+3*i,387,1+(i%2),9,'#2c506f');
    for(const x of [28,325,687,984]){
      screw(x,91); screw(x,309); screw(x,430);
      box(x-4,83,1,232,'#70c9ff19');
    }
    box(976,275,21,42,'#06172b');
    box(979,278,15,21,'#73243b');
    glow(980,281,13,12,'#f1444c',13);
    box(981,282,11,3,'#ffc9a1');
    box(979,301,15,12,'#672840');
    box(980,302,13,7,'#d53150');
    // Bellows, inset black rubber and silver end caps.
    edge(998,0,[[2,'#3978a8'],[2,'#12365e'],[1,'#518dbe'],[3,'#081832'],
      [3,'#010b1c'],[2,'#164163'],[3,'#071630'],[2,'#030e22'],[2,'#17355a'],
      [1,'#4c82ab'],[3,'#092040'],[2,'#28597c']],489);
    box(1002,489,19,3,'#182e46');
    edge(0,0,[[2,'#386484'],[1,'#041226'],[3,'#1e4b71']],441);
    return car;
  }
  const lengthScale=8, durationScale=2;
  let duration=0;
  function prepare() {
    const rect=canvas.getBoundingClientRect();
    w=rect.width || innerWidth;
    h=rect.height || innerHeight;
    const ratio=Math.min(devicePixelRatio || 1, 2048/w, 1080/h);
    canvas.width=Math.max(1,Math.round(w*ratio));
    canvas.height=Math.max(1,Math.round(h*ratio));
    // Eight times the original consist (2x the previous 4x), in whole cars
    // of the original size; the passage still takes twice the original time.
    const originalCount=Math.max(1,Math.round(1.07*w/h));
    span=Math.max(1.44*h,Math.min(2.34*h,2.14*w/originalCount));
    count=originalCount*lengthScale;
    const previous=duration;
    // Twice the original 2100 ms shot; the fast-to-slow braking lives in progress().
    duration=2100*durationScale;
    screen.imageSmoothingEnabled=canvas.height<TH;
    if(!car)paintCar();
    return previous?duration/previous:1;
  }
  function progress(ms){
    // Standard ease-out (cubic): quick entry, then a long visible braking tail.
    const t=Math.min(1,Math.max(0,ms/duration));
    return 1-(1-t)**3;
  }
  function draw(t) {
    const length=count*span, x=w-(length+w)*t;
    const W=canvas.width, H=canvas.height;
    screen.clearRect(0,0,W,H);
    for(let i=0;i<count;i++){
      const left=Math.round((x+i*span)*W/w);
      const right=Math.round((x+(i+1)*span)*W/w);
      if(right>0&&left<W)screen.drawImage(car,left,0,right-left,H);
    }
    // The crossfade starts and ends with the actual edges of the train.
    return {lead:x,covered:-x/(length-w)};
  }
  function clear() {
    if(car)car.width=car.height=0;
    car=null;
    canvas.width=canvas.height=1;
  }
  return {prepare,progress,draw,clear};
};

// The two eyes are drawn separately. Their angle and lid openings differ.
function drawFace({line,base,shade,hatch,glint,eye}) {
  const ink='#141417', lash='#0c0c0e', soft='#69696d', paper='#f8f8f7';

  // The underside of the jaw and the shadow that falls across the neck.
  base('M753 598 L890 532 Q894 641 901 711 C904 753 925 754 926 790 L928 833 L855 868 L767 824 L745 727 Q780 714 753 598Z',paper);
  line('M897 668 C894 755 926 747 925 801',2.7);
  line('M739 722 Q775 750 802 762 Q817 769 827 785',1.9);
  line('M863 788 Q898 788 926 785',1.8);
  shade('M753 598 L889 552 L898 665 L859 678 C843 698 797 762 787 756 L745 727 Q780 714 753 598Z','#a1a1a3');
  line('M760 641 Q774 714 745 727',2.7);
  shade('M725 607 L903 548 L887 595 Q854 608 794 684 L753 635Z',ink);
  shade('M864 741 Q856 766 846 786 Q842 793 850 792 Q874 788 909 787 Q861 790 857 779 Q858 761 864 741Z','#a6a6a9');
  shade('M789 755 L813 768 L826 785 L815 773Z','#626266');

  // Ear, cheek and chin.
  base('M935 460 Q956 427 973 441 C991 453 998 482 969 502 Q950 520 928 518Z',paper);
  line('M957 454 Q968 430 982 454 Q1001 476 968 502',2.7);
  line('M966 455 Q979 462 973 482',2.3,soft);
  shade('M967 454 Q984 457 983 472 L974 485 Q976 466 967 454Z');
  shade('M970 463 Q975 475 971 482 L976 477Z',ink);
  glint('M972 454 Q983 461 981 470 L978 463Z');
  base('M594 466 C544 302 702 185 827 252 Q935 277 950 428 L916 540 C897 583 850 619 815 645 Q808 651 796 647 C725 626 696 615 676 586 Q641 541 608 496Z',paper);
  line('M608 496 Q641 541 676 586 C696 615 725 626 796 647',2.5);
  line('M795 647 Q809 651 817 644 C849 619 890 590 910 550',2.7);
  line('M661 566 L685 596',1.5,soft);

  // Brows and upper-lid folds, drawn from bridge to temple.
  line('M677 420 C650 414 611 429 589 452',1.65);
  line('M653 420 Q633 422 615 433',2.2);
  line('M750 394 C781 366 828 356 865 355',1.5);
  line('M756 389 Q781 368 825 360',2);
  line('M620 472 C638 456 667 441 693 451',1.65,soft);
  line('M643 463 Q669 455 688 459',1.2,soft);
  line('M781 425 Q793 387 870 388',1.65,soft);
  line('M790 418 Q807 406 827 399',1.35,soft);
  shade('M657 448 Q667 444 679 448 L689 455 Q678 450 657 448Z','#c9c9cb');
  shade('M778 420 Q784 406 801 400 Q792 405 788 412Z','#cacacd');

  // Far eye. Start at the outer lid, keep a narrow white wedge below it.
  base('M626 496 Q668 458 702 474 L704 489 L669 504 Q647 515 626 496Z','#fff');
  line('M616 500 Q644 469 679 469 Q699 468 710 476',4.1,lash);
  line('M651 478 C651 490 656 501 670 504',3.6,ink);
  line('M696 471 Q704 477 702 489',2.8,ink);
  line('M649 510 Q658 510 669 504 L705 488',1.8,ink);
  shade('M625 498 Q648 470 677 467 L696 472 Q671 474 634 503Z','#c5c5c7');
  eye(8140,'M650 478 Q672 463 695 471 Q704 478 704 489 Q686 495 669 505 Q652 499 650 478Z',ink);
  eye(8140,'M656 478 Q676 466 695 473 Q702 480 701 489 Q680 497 671 503 Q656 497 656 478Z','#88888c','#fff');
  shade('M655 478 Q670 462 694 472 L699 480 Q680 475 657 490Z','#3d3d41');
  shade('M658 492 Q678 478 700 482 L698 478 Q676 475 657 487Z','#5e5e63');
  shade('M666 500 Q668 490 677 491 L681 495 Q687 486 696 485 L700 489 L670 503Z','#b9b9bd');
  eye(8390,'M672 474 C676 467 690 474 687 486 Q684 493 676 484 Q671 479 672 474Z',ink);
  eye(8070,'M606 503 L621 488 L610 492 Q622 480 640 474 L618 480 Q680 447 712 475 L693 472 Q656 469 629 497 Q637 505 648 509 Q629 508 616 502Z',lash);
  line('M613 499 C639 477 667 461 692 467',3.7,ink);
  line('M619 496 L610 486',2.2,lash);
  line('M617 490 L610 490',1.6,lash);
  line('M646 508 L639 512',1.75);
  line('M655 509 L650 514',1.45);
  line('M664 506 L661 510',1.4);
  eye(8550,'M675 474 Q678 470 682 476 Q685 481 679 480 Q674 478 675 474Z');
  glint('M653 497 Q660 492 667 493 L658 500Z');
  glint('M697 482 L705 478 L705 482Z');
  glint('M688 492 l4 -3 l-1 3Z');

  // Near eye. The sharp upper lash cuts across the top of the iris.
  base('M787 444 Q824 394 887 403 Q881 427 862 435 L816 446 Q800 446 787 444Z','#fff');
  line('M788 441 C810 409 846 397 888 402',4.7,lash);
  line('M813 419 Q816 439 824 444',3.4,ink);
  line('M860 405 Q870 417 862 434',3.2,ink);
  line('M815 446 Q841 438 862 435 Q878 431 884 418',1.8,ink);
  shade('M786 445 Q816 404 884 402 L881 414 Q829 404 786 445Z','#c9c9cb');
  eye(8320,'M812 418 Q833 402 861 404 Q872 415 863 435 L824 445 Q814 439 812 418Z',ink);
  eye(8320,'M817 418 Q838 405 858 405 Q868 418 861 434 L826 443 Q817 436 817 418Z','#8a8a8d','#fff');
  shade('M816 418 Q833 404 859 404 L864 415 Q840 411 817 427Z','#38383d');
  shade('M818 430 Q837 415 864 418 L863 414 Q840 410 817 426Z','#636368');
  shade('M824 440 Q831 425 843 432 Q848 423 859 425 L861 433 L826 443Z','#b9b9bd');
  eye(8540,'M835 417 C834 409 842 412 844 419 C848 434 836 431 835 417Z',ink);
  eye(8250,'M785 445 L797 425 L782 436 Q807 402 852 394 L865 392 L879 386 L873 394 Q888 395 896 390 L890 397 L907 397 Q892 401 890 410 L878 426 L883 407 Q835 397 785 445Z',lash);
  line('M797 429 Q837 393 889 400',4.3,ink);
  line('M865 396 Q872 390 879 389',2,lash);
  line('M878 396 Q887 396 895 391',2,lash);
  line('M884 405 L899 401',2.1,lash);
  line('M859 434 L868 435',1.6);
  line('M866 433 L874 433',1.4);
  line('M874 428 L881 428',1.4);
  eye(8700,'M834 416 Q835 409 841 413 Q844 415 840 420 Q836 420 834 416Z');
  glint('M811 437 L824 432 L819 439 L812 440Z');
  glint('M858 422 L870 420 L868 423 L860 424Z');
  glint('M848 435 l5 -4 l-2 4Z');

  // The nose is a plane of grey. Leave a fine break at the centre of the lip.
  line('M748 490 Q740 500 737 509',1.15,'#b7b7ba');
  shade('M746 490 Q751 495 749 505 L758 521 Q737 516 737 511 Q738 504 746 490Z','#a4a4a7');
  line('M749 506 L757 519',1.2,soft);
  line('M766 568 Q770 569 780 564',2.1,ink);
  line('M784 563 Q798 559 811 554',1.55,ink);
  line('M803 557 Q810 555 812 553',2.35,ink);
  hatch('M675 519 l-4 7',1,'#b1b1b4');
  hatch('M681 517 l-5 8',1.2,'#b1b1b4');
  hatch('M686 518 l-3 5',1,'#b1b1b4');
  hatch('M840 457 l-3 7',1,'#b1b1b4');
  hatch('M847 454 l-5 10',1.2,'#b1b1b4');
  hatch('M852 455 l-3 7',1,'#b1b1b4');
}

// Nape, underlayers and the tufts that curl out against the hood lining.
function backHair({line,base,shade,hatch,glint}) {
  const ink='#19191c', mid='#9c9ca0', low='#68686d';

  // The short, overturned ends below the chin.
  base('M543 485 C562 570 565 611 588 630 Q565 617 551 589 Q555 616 579 635 Q610 633 598 677 Q608 674 606 653 L634 678 L641 611 L602 538 Z');
  shade('M543 485 C562 570 565 611 588 630 Q565 617 551 589 Q555 616 579 635 Q610 633 598 677 Q608 674 606 653 L634 678 L641 611 L602 538 Z',mid);
  line('M568 566 Q569 603 587 628 Q566 617 555 594',1.8);
  line('M577 661 Q583 683 608 680 Q592 678 580 664',1.5);
  shade('M626 539 Q650 574 679 592 Q640 592 626 539 M646 638 Q657 639 658 607 Q660 685 620 649 Z',low);
  base('M680 596 Q685 628 700 643 L696 614 Q710 676 761 665 Q747 678 720 664 Q739 694 768 683 Q751 700 713 683 Q724 700 744 704 C711 709 664 669 680 596Z');
  shade('M680 596 Q685 628 700 643 L696 614 Q710 676 761 665 Q747 678 720 664 Q739 694 768 683 Q751 700 713 683 Q724 700 744 704 C711 709 664 669 680 596Z',mid);
  line('M696 615 Q713 673 760 665 Q745 677 725 668',2);
  line('M718 657 Q738 693 766 683 Q746 702 711 681 Q724 701 744 704',1.8);
  shade('M673 673 Q727 721 754 722 C721 733 699 692 673 689Z',low);

  // Deep side of the cut, behind the exposed ear.
  base('M938 355 Q1032 453 1006 564 Q1006 636 954 691 Q977 679 997 620 Q977 664 937 661 Q960 649 958 630 Q947 701 901 715 Q932 695 935 664 Q923 690 886 693 L927 585 Q982 553 938 355Z');
  shade('M938 355 Q1032 453 1006 564 Q1006 636 954 691 Q977 679 997 620 Q977 664 937 661 Q960 649 958 630 Q947 701 901 715 Q932 695 935 664 Q923 690 886 693 L927 585 Q982 553 938 355Z',mid);
  shade('M960 382 Q1015 437 989 582 L978 596 L955 648 Q954 673 914 694 Q966 622 960 608 L957 568 Q994 508 960 382Z',low);
  line('M990 470 Q1001 621 936 659 Q977 664 998 617',2);
  line('M981 633 Q977 668 955 690 Q1002 670 1008 543',1.8);
  line('M965 594 Q959 691 903 714 Q925 699 936 664 Q918 690 887 693',2.1);

  // Negative spaces between these curls are the dark cloth, not a second fill.
  base('M988 396 Q1057 451 1059 561 Q1060 597 1041 613 Q1067 578 1045 514 Q1061 627 1013 644 Q1053 610 1015 467 Z');
  shade('M988 396 Q1057 451 1059 561 Q1060 597 1041 613 Q1067 578 1045 514 Q1061 627 1013 644 Q1053 610 1015 467 Z',mid);
  shade('M1047 451 C1075 499 1092 583 1045 582 C1074 565 1078 536 1047 451 M1041 473 C1084 512 1109 585 1071 608 C1097 580 1081 530 1041 473Z',mid);
  line('M1047 449 Q1108 571 1045 582 Q1094 552 1047 449',1.5);
  line('M1041 473 C1084 512 1109 585 1071 608 C1097 580 1081 530 1041 473',1.5);

  base('M971 384 C1011 422 1041 501 1049 554 C1061 622 1041 663 1004 672 Q1057 649 1024 531 C1028 603 990 630 951 609 Q999 621 1004 544 C981 575 965 555 960 548 C1018 580 981 428 971 384Z');
  shade('M971 384 Q1018 429 1035 522 L1019 495 Q1007 427 983 409 L1000 459 Z',mid);
  shade('M1033 500 Q1057 566 1048 610 Q1043 583 1038 574 L1038 606 Z',mid);
  line('M970 381 Q1055 481 1053 594 C1053 635 1034 672 1004 672',2);
  line('M1004 672 Q1059 649 1024 530 Q1025 620 966 616 Q955 615 950 608',1.8);
  line('M951 609 C998 618 1027 524 987 417',1.65);
  line('M974 560 Q1035 547 972 388',1.9);
  line('M966 555 Q1009 562 976 419',1.45);

  // Fine flyaway curls at the left edge.
  base('M557 310 Q460 392 476 511 Q481 534 501 548 Q473 532 473 485 Q458 536 485 563 Q438 532 506 371 Z');
  shade('M557 310 Q452 409 477 485 Q479 448 509 397 L493 460 Z',mid);
  line('M551 314 Q513 346 490 394 Q455 485 483 529 Q490 543 501 548',1.8);
  line('M477 457 Q453 535 484 563 Q463 539 474 493',1.55);
  base('M520 394 C476 472 518 517 483 548 Q523 525 520 415 Q480 585 511 620 Q493 581 533 520Z');
  line('M522 394 Q497 441 500 489 Q502 532 483 548',1.75);
  line('M532 520 C512 545 496 585 511 620 Q484 589 509 487',1.8);
}

function frontHair({line,base,shade,hatch,glint}) {
  const ink='#19191c', mid='#a0a0a3', half='#c5c5c7', soft='#e2e2e3';
  // Outer lock that grows from the left temple and turns up beside the wrist.
  base('M628 232 Q497 323 500 465 Q523 438 529 411 C525 491 489 584 448 559 C468 583 524 555 532 508 Q536 554 514 589 Q532 575 544 548 L586 518 Z');
  shade('M628 232 Q506 316 500 465 Q513 446 534 394 L523 432 Q547 390 562 387 L577 316 Z',mid);
  shade('M533 423 Q511 487 504 517 L483 551 Q525 530 533 469Z',soft);
  line('M586 273 Q499 372 500 465 Q517 445 523 429',2.5);
  line('M518 474 C511 536 472 580 448 559',1.55);
  line('M448 559 C474 583 529 550 533 501 Q537 558 514 589',2);

  // Staggered, overlapping spikes at the nape.
  base('M552 471 C518 534 545 617 468 632 Q502 640 518 614 Q521 672 554 674 Q524 661 532 603 Q551 667 603 627 C553 664 547 583 553 548 Q579 605 634 599 C590 588 566 505 552 471Z');
  shade('M539 532 Q538 592 561 625 Q541 604 541 585 Q539 595 543 611 Q529 569 539 532 M562 539 Q587 591 634 599 Q578 594 562 539',half);
  line('M540 492 C524 561 538 615 468 632 Q497 642 518 614',1.9);
  line('M518 610 Q520 674 554 674 Q525 661 532 598',1.65);
  line('M530 605 C545 659 593 649 603 627 Q573 654 552 599 Q545 580 553 548',2.1);
  line('M558 525 Q580 591 630 599 Q575 604 553 548',1.9);

  base('M589 553 Q629 663 691 633 Q677 651 648 644 Q681 688 709 661 Q706 686 664 673 Q673 698 665 714 C663 677 609 686 589 553Z');
  shade('M589 553 Q625 641 649 644 L623 633 L650 663 Q609 643 589 553Z',soft);
  line('M595 566 Q635 665 691 633 Q680 653 641 642',2);
  line('M626 626 C651 675 690 682 709 661 Q703 685 664 674',2);
  line('M645 657 Q679 687 665 714 C663 676 615 679 598 593',1.75);

  // Right temple, a broad bend from the clip to the jaw.
  base('M833 248 Q936 289 962 401 C990 522 949 594 973 630 Q956 623 961 524 C958 628 918 652 862 718 Q891 709 910 657 Q877 691 840 685 Q893 660 902 568 Q899 646 838 660 C888 641 898 588 904 544 Q879 580 854 578 Q910 556 902 487 Q870 535 849 534 Q883 520 896 455 Q871 496 844 495 Q923 449 858 336 Z');
  shade('M851 282 Q946 304 962 410 L932 375 L927 358 Q913 359 873 324 Z',mid);
  shade('M950 371 Q980 426 974 495 L960 443 L948 428 L954 452 Q939 407 938 397 L942 406 Q938 387 929 361Z',half);
  shade('M923 379 Q921 477 862 528 Q924 481 923 379 M956 452 Q942 580 867 679 Q935 613 956 452Z',soft);
  line('M876 349 C912 409 899 474 844 495 Q875 494 902 445',2.3);
  line('M915 375 Q919 451 855 486',1.25);
  line('M897 455 Q885 520 849 534 C877 532 931 461 935 396',2);
  line('M904 487 Q907 552 854 578 Q902 577 918 470',1.85);
  line('M911 450 Q922 518 889 557',1.25);
  line('M904 544 C900 585 871 657 838 660 Q890 656 911 557',1.85);
  line('M944 413 Q957 454 928 527',1.25,'#65656a');
  line('M950 506 C929 620 872 690 840 685 Q885 697 934 613',2.05);
  line('M907 661 Q888 710 862 718 C911 715 959 593 961 524',2.05);
  line('M933 559 Q911 640 868 679',1.1,'#69696c');
  line('M954 396 C985 490 943 608 973 630 Q962 607 971 536 C985 426 946 324 896 296',1.8);
  shade('M960 504 Q956 589 942 617 Q952 605 958 588 M924 616 Q900 678 862 710 Q905 681 924 616',ink);

  // Main side fringe, starting at the part and ending just outside the eye.
  base('M664 211 Q546 281 524 405 C518 494 533 576 665 605 Q618 594 595 542 Q649 595 694 574 C656 587 621 534 608 498 Q627 427 637 302 Z');
  shade('M535 421 L553 335 L563 323 L558 365 Q577 293 601 269 L667 216 L622 331 L590 355 L585 405 L583 361 L571 385 L573 352 L559 408 L557 382 Z',mid);
  shade('M534 420 C536 528 590 595 662 604 Q559 552 534 420 M604 496 Q622 561 668 578 Q629 554 604 496',soft);
  line('M574 310 C517 391 532 499 551 522',1.45);
  line('M550 316 C505 398 516 568 665 605 C614 606 555 545 548 458',2.05);
  line('M572 454 C597 555 665 601 694 574 Q644 591 608 498',2);
  line('M545 441 Q544 520 582 570',1.1,'#66666b');
  base('M591 270 C551 329 473 508 433 442 C438 483 509 500 558 374 L582 367Z');
  shade('M589 272 Q526 341 508 451 Q522 440 539 402 L536 421Z',mid);
  line('M580 281 C547 330 528 486 457 466 Q438 459 433 442',1.8);
  line('M433 442 Q437 463 457 473 C514 499 551 379 552 354',1.7);

  // Thick lock draped across the left cheek.
  base('M631 230 C568 267 545 394 568 464 Q593 578 680 554 C628 561 574 455 606 360 L627 315 Z');
  shade('M631 230 Q563 287 567 380 L607 329 L627 315Z',mid);
  shade('M576 430 Q578 517 665 558 Q601 512 576 430',soft);
  line('M603 264 Q570 313 573 403',1.55);
  line('M566 429 C575 549 642 574 680 554 Q636 564 588 469',2.2);
  line('M576 368 Q578 498 644 539',1.15);

  // Crown, its tapered teeth, then the long arc that falls past the brow.
  base('M577 325 Q596 233 657 207 L854 243 L909 298 L892 397 Q831 379 778 315 Q782 427 756 453 L769 422 Q750 478 737 489 Q769 428 742 358 L636 336 Q619 407 631 475 Q617 462 614 438 Q611 458 615 494 L605 470 L606 503 Q561 429 577 325Z');
  shade('M580 371 Q587 264 654 215 L705 221 Q815 232 901 299 L898 357 L883 326 Q863 289 834 284 L816 275 L834 300 L789 263 L759 259 L792 291 L727 251 L683 243 L626 304 L625 324 L591 355 L582 391Z',mid);
  shade('M622 312 Q619 410 631 475 Q627 427 641 389 L639 325 Z M764 288 Q795 330 819 347 L776 327Z',mid);
  line('M584 348 Q562 419 606 503 Q599 463 602 433',1.85);
  line('M599 388 Q598 455 615 494 L613 435 Q619 462 631 475 Q612 388 643 276',1.55);
  shade('M606 504 L607 471 L611 483 L606 455 Q614 489 616 495 L613 483Z',ink);
  line('M795 248 Q867 312 892 397 C849 383 810 343 765 298',2.35);
  line('M851 301 Q884 341 890 396',1.4);
  line('M733 239 Q833 325 839 399 Q839 362 794 313',1.65);
  line('M767 300 Q810 336 814 344 L778 315 Q786 404 756 453',2.25);
  line('M751 300 Q772 370 754 434',1.4);
  shade('M777 316 L813 344 L766 305 Q778 333 778 363Z',ink);

  // Finer strands fork from the part. The overlapping curves are individual
  // strokes so the tips can be inked in a separate motion.
  base('M637 229 Q603 347 659 436 L650 414 Q694 461 731 492 L719 460 L744 474 L773 482 Q755 470 735 445 C759 457 777 465 798 462 Q762 448 754 406 Q779 296 693 208 Z');
  shade('M638 230 Q619 265 625 330 L656 260 L653 284 L685 248 L709 255 L739 306 Q726 262 696 221 L704 224 L691 212 Z',mid);
  shade('M623 328 Q636 382 653 401 L644 373 Q671 418 703 448 Q647 380 623 328 M745 334 L741 391 L750 379 L754 406Z',soft);
  line('M631 245 C612 319 632 385 694 460',2);
  line('M647 391 Q671 455 731 492 L704 446 Q734 478 773 482 Q747 469 700 414',1.95);
  line('M710 420 Q761 468 798 462 Q774 455 746 424',1.8);
  line('M695 220 Q753 260 760 373 Q762 413 754 435',2.25);
  line('M707 246 Q769 326 737 395',1.4,'#65656b');
  line('M702 333 Q704 393 736 423',1.35,'#88888d');
  line('M689 245 Q666 333 719 420',1.35,'#7a7a7d');
  base('M659 218 Q628 304 733 377 Q676 369 656 322 Q688 403 749 431 Q673 411 643 336 Q608 278 659 218Z');
  shade('M659 218 Q640 258 660 297 L652 235 L623 291 L650 223Z',mid);
  line('M658 221 C634 278 672 356 733 377 Q655 359 648 266',1.6);
  line('M664 334 C675 373 709 414 749 431 Q652 402 636 302',1.6);
  line('M639 241 Q610 334 684 402',1.65);
  shade('M652 215 Q622 255 626 309 Q615 260 637 231Z M661 216 Q677 213 709 239 L693 215Z',ink);
}

// Coordinates are on a 1254-unit square. The open end of the hood sits
// behind the short hair. Its lip and the hand sit in front of the fringe.
function lining({base,line,shade}) {
  const d='M372 458 Q362 398 416 338 L625 184 821 171 1050 349 1177 552 1165 674 1103 774 1018 805 945 791 927 748 748 737 653 723 469 721 405 661 Q393 649 391 604 Q387 546 372 492Z';
  base(d);
  shade(d,'#19191c');
  line('M373 471 Q388 546 393 618 Q394 642 408 661 L447 699',3.7);
  shade('M900 722 Q941 743 979 737 L961 763 L945 776 Q921 752 900 722Z','#f3f3f1');
  shade('M914 739 L967 740 L946 758Z','#aaa9ac');
}
function drawHood({base,line,shade,hatch,glint}) {
  const K='#18181b',M='#9e9ea0',D='#616164';
  // Far ear
  base('M423 274 Q397 222 386 168 C382 150 417 148 451 140 Q536 118 671 146 L523 330 447 320Z');
  line('M433 286 Q401 227 387 173 Q382 155 400 152 C465 132 529 124 628 140',4.1);
  line('M395 150 Q497 119 630 137',1.05,'#79797d');
  shade('M414 251 L402 211 Q417 246 433 275 L422 273Z',K);
  const e='M420 170 C442 161 500 155 565 174 L490 294 L475 288 Q443 248 420 179Z';
  shade(e,K);line('M420 178 Q418 169 422 168 C469 156 515 162 565 174',3);
  shade('M422 172 Q497 152 550 181 L493 259 L478 267 Q443 237 422 172Z',D);
  // The two ears share the crest of the hood.
  base('M445 320 L479 286 Q533 209 585 159 L624 139 Q703 73 816 94 C885 56 985 9 1041 8 Q1057 6 1061 24 Q1090 166 1084 289 C1132 377 1156 414 1165 468 Q1194 510 1219 553 Q1226 624 1172 690 L1101 772 L1067 752 L935 806 L969 738 L1127 600 Q1154 578 1143 563 C1120 530 990 406 917 329 Q836 239 655 218 C568 286 508 349 458 369Z');
  line('M466 304 L525 228 Q554 193 589 156 L625 139 Q708 74 816 95',3.55);
  line('M556 209 L592 157 620 145',2.5);
  line('M491 282 Q543 198 593 156',1.2);
  line('M780 119 Q902 32 1012 12 Q1055 2 1059 17 C1081 86 1094 233 1084 288',4.2);
  line('M791 108 Q948 10 1046 5',1.15,'#858588');
  line('M1059 246 Q1082 274 1108 329 Q1157 413 1165 472',3.7);
  line('M981 293 Q1118 424 1165 469 Q1201 507 1218 551 C1226 580 1200 653 1172 688 L1103 771',3.9);
  line('M1216 552 Q1223 582 1201 633',1.2);
  line('M482 289 Q563 224 635 182',2.5);
  line('M456 368 C516 337 568 284 655 218',3.2);
  line('M655 218 Q776 227 875 280 Q904 298 957 370',4);
  line('M944 355 C1026 441 1112 514 1145 562 Q1156 578 1129 598 L967 742',3.6);
  line('M1141 582 Q1115 645 1077 696',1.95);
  line('M973 736 L925 803',3.1);
  shade('M452 321 L559 257 L527 290 L461 334Z',M);
  shade('M459 354 Q492 351 562 299 L460 377Z',K);
  shade('M596 192 L629 161 Q669 147 706 146 L635 182Z',M);
  shade('M632 213 Q707 188 765 180 Q774 177 781 184 L850 230 Q798 204 769 205 L739 205 L690 199Z',M);
  shade('M816 94 L750 119 Q742 123 812 155 L803 143 L840 122 C804 130 776 136 775 128Z',M);
  shade('M806 145 Q833 145 857 176Z',M);
  shade('M867 184 L967 236 L1004 306 L948 258Z',M);
  const inside='M851 114 Q935 55 1015 44 Q1024 42 1024 49 C1026 95 1012 169 1000 226 Q936 164 851 114Z';
  shade(inside,K);
  shade('M856 113 Q948 54 1017 44 Q1025 42 1023 67 Q1013 161 993 194Z',D);
  line('M848 116 Q931 57 1009 45 Q1024 41 1024 47 Q1028 98 1000 226 Q934 163 851 114',2.7);
  shade('M1059 21 Q1053 168 1018 265 Q1096 317 1110 373 L1048 350 L1157 459 Q1152 403 1084 282 L1082 198Z',M);
  shade('M1060 246 L1073 260 Q1085 247 1083 184 L1085 290Z',K);
  shade('M1156 543 Q1173 555 1185 583 L1217 574 Q1200 655 1161 692 L1000 787 L935 805 L1087 702 Q1164 591 1161 570Z',M);
  shade('M1016 756 L1167 683 L1102 773 L1066 752Z',K);
  shade('M866 277 C767 240 689 222 656 218 L716 226 L830 255Z',K);
  shade('M910 307 L947 306 L993 345 L940 326 L929 346Z',M);
  // Folds to the left, deliberately broken at the shoulder.
  base('M371 471 L381 466 Q413 593 443 630 L508 646 L579 682 L623 723 L511 705 414 665 Q394 653 394 613Z');
  line('M371 466 Q386 552 394 617 Q397 658 414 668 L463 702',3);
  shade('M381 467 L405 483 L427 537 L417 581 Q387 517 381 467Z',K);
  shade('M417 581 L425 543 L484 635 L512 648 L441 631Z',M);
  shade('M394 642 L404 590 L439 636 L515 696Z',M);
  shade('M400 644 L517 696 L478 730 L409 669Z',K);
  line('M439 630 L508 646 L563 676',1.65);
  glint('M445 629 L460 632 L492 643 L465 638Z');
}
function drawPin({base,shade,line,hatch,glint}) {
  const K='#19191c';
  base('M890 352 L913 343 L924 391 Q925 398 904 400 L896 373Z');
  for(let i=0;i<4;i++){
    const x=890+3.9*i,y=352+12*i;
    const p='M'+x+' '+y+' l20 -4 q3 .5 4 5 l1 5 q0 3 -3 4 l-16 3 q-4 0 -4 -3Z';
    shade(p,i===3?'#464649':'#68686a');
    line(p,2.9,K);
    glint('M'+(x+4)+' '+(y+2)+' l4 -1 .6 6 -3 1Z');
  }
  // Lightbulb pin: white globe with the cyan pulse, screw base underneath.
  const bulb='M897 264 C915 264 930 279 930 298 C930 311 923 320 912 325 L882 325 C871 320 864 311 864 298 C864 279 879 264 897 264Z';
  base(bulb);
  shade('M869 315 Q886 331 909 326 Q894 338 876 327Z','#c6c6ca');
  line(bulb,3.6,K);
  glint('M874 293 Q877 274 896 268 Q881 279 881 294Z');
  line('M869 299 H881 L888 285 L896 314 L904 283 L911 307 L917 297 H927',4.4,'#1aa7d8');
  const screw='M882 325 H912 V338 Q912 345 905 345 H889 Q882 345 882 338Z';
  base(screw,'#d9d9dc');
  line(screw,3,K);
  line('M883 333 H911',2.4,K);
  line('M883 339 H911',2.4,K);
  base('M889 345 H905 V349 Q905 355 897 355 Q889 355 889 349Z','#bcbcc0');
  line('M889 345 V349 Q889 355 897 355 Q905 355 905 349 V345',2.4,K);
}
function drawHand({base,line,shade,hatch,glint}){
  const d='M240 508 Q252 473 266 456 C291 411 305 333 330 316 Q340 311 353 310 L399 271 Q405 264 415 266 Q449 267 469 282 L499 307 Q495 319 470 316 L437 301 Q448 320 456 337 L467 383 Q458 389 450 382 L399 434 Q368 474 339 484 Q322 491 307 540Z';
  base(d);
  // Gesture of the wrist, followed by thumb, index, knuckles and curled tips.
  line('M241 506 Q252 468 266 456 C286 420 301 357 318 335 L329 317 Q333 312 351 311',3.6);
  line('M347 313 Q366 302 399 271 Q405 264 414 266 Q449 268 462 277 L498 306 Q497 318 476 316 Q469 316 447 305 L419 298',3.65);
  line('M480 299 Q489 309 497 307',1.7);
  line('M347 312 Q360 316 413 299 Q422 295 428 300 Q442 315 453 333 Q458 343 459 354 L467 383 Q451 390 441 368 L424 342 L413 331',3.05);
  line('M453 365 Q456 380 465 383',1.75);
  line('M341 325 C365 338 412 334 419 347 Q423 351 421 382 Q422 405 411 415 L398 434 Q390 437 390 421',3.2);
  line('M399 414 Q391 422 394 431',1.6);
  line('M342 345 Q351 356 393 364 Q403 364 402 377 L401 401 Q402 411 396 412 L373 431 Q360 424 380 390',3.2);
  line('M372 428 Q370 422 381 414',1.45);
  line('M333 382 Q346 390 355 390 Q367 390 382 386',2.5);
  line('M371 388 Q370 396 377 401',2.4);
  line('M331 416 Q354 401 348 392',2.35);
  line('M343 404 Q346 430 338 457',1.55);
  line('M450 380 Q424 411 403 430 Q369 474 340 484 Q322 491 307 540',3.4);
  shade('M299 484 Q326 481 340 453 L331 484 L388 455 Q361 480 339 485 Q323 493 310 526 L303 506Z');
  shade('M343 409 L358 389 L385 386 Q369 406 371 424 Q351 423 343 444Z','#a6a6a9');
  shade('M345 394 L330 381 L356 390 L382 386 L376 403 L364 394 L352 395 L341 410Z','#1c1c20');
  shade('M421 347 L437 364 L443 375 L421 389Z','#a1a1a4');
  shade('M381 432 Q393 455 404 418 L422 394 L423 384 L440 372 L452 382 Q419 421 380 459Z','#9b9b9f');
  shade('M413 298 L437 307 L460 318 L448 329 L424 299Z','#1a1a1c');
  shade('M385 336 Q412 333 414 324 L435 351 L422 345 L417 350Z','#1a1a1c');
  shade('M420 385 L421 377 L438 370 L445 376 L436 375Z','#1a1a1c');
  shade('M393 431 L387 420 L391 417Z','#202023');
  hatch('M319 344 L335 337 M333 374 L345 381 M340 399 L347 396 M386 390 L395 386',1.45);
  glint('M256 471 Q286 428 295 400 L282 444Z');
}

// Oversized sweatshirt. The seams, folds, lettering and laces are separate
// marks so they can be drawn and shaded in the same order as on paper.
function drawCoat({line,base,shade,hatch,glint}) {
  const ink='#18181b', graphite='#66666a';
  const leftCollar='M440 697 Q475 683 510 690 L450 634 C515 648 601 663 647 679 L684 692 C707 699 717 721 733 745 Q750 771 770 790';
  const neckline='M770 790 Q818 819 847 860';
  const rightCollar='M847 860 Q902 821 940 787 Q1023 742 1067 752 L1115 784 Q1125 788 1116 812';
  const shoulder='M1116 812 Q1140 809 1184 857 C1197 870 1193 919 1188 947';
  const side='M1188 947 Q1206 991 1222 1037 Q1225 1045 1221 1058 Q1207 1099 1215 1127 Q1244 1203 1250 1259';
  const arm='M305 785 Q352 702 393 675 Q401 666 440 697';
  const body=[arm,leftCollar,neckline,rightCollar,shoulder,side].map((d,i)=>i?d.replace(/^M\\d+ \\d+/,''):d).join('')+' L288 1259 Q303 1177 335 1083 Z';
  base(body);

  // The inner collar turns over to reveal a narrow dark seam.
  shade('M439 697 Q465 684 494 689 L517 691 L506 673 L546 702 Q481 681 439 697Z',ink);
  shade('M408 649 L446 633 L506 690 L488 688 Z');
  shade('M400 646 L485 688 Q465 689 444 697 L411 672Z',ink);
  shade('M705 707 Q744 723 780 757 L807 816 L770 788 L750 752 L735 746 Z',ink);
  shade('M737 737 L756 748 L765 779 Z');
  line('M449 634 Q559 660 611 669 L643 677',1.25);
  line('M686 692 C707 699 717 721 733 745 Q750 771 770 790',3);
  line(neckline,3.1);
  line('M847 860 Q902 821 940 787',3.2);
  line('M1008 765 Q1041 747 1067 752 L1115 784 Q1125 788 1116 812',3.5);
  line(shoulder,3.6);
  line(side,3.8);
  line('M289 1257 Q302 1180 334 1107',3.1);
  line(arm,3.1);

  // Shoulder, bent elbow and the pleats in the cloth on the chest.
  line('M348 740 Q413 706 450 699 C484 687 506 683 544 699',2.35);
  line('M409 697 Q469 699 483 720 Q498 747 516 784',1.9);
  line('M518 790 Q544 844 547 875 Q547 914 533 977',2.3);
  line('M534 977 Q487 1036 425 1119',2.5);
  line('M548 973 Q609 923 689 898',1.6);
  line('M843 855 Q820 875 803 901',1.95);
  line('M804 901 L850 865',1.05);
  line('M950 862 Q1036 817 1105 813 Q1122 809 1139 818',2.2);
  line('M970 866 Q1023 853 1081 846 Q1133 846 1175 871',1.8);
  line('M1042 972 Q1014 1066 948 1199',2.25);
  line('M1038 1118 Q1110 1043 1153 1021 Q1194 997 1213 1031',1.8);
  line('M951 1194 Q993 1156 1046 1116 C1116 1063 1160 1020 1191 1026',2.1);
  line('M952 1193 Q917 1230 906 1256',2.35);
  line('M1189 1027 Q1194 1099 1174 1256',2.15);

  // Shoulder shadows under the folded-back hood.
  shade('M361 728 Q389 708 411 697 Q428 697 448 701 L413 717 Z');
  shade('M356 741 Q410 734 447 742 Q467 746 495 807 L479 790 Q407 751 356 741Z',ink);
  shade('M526 743 Q553 772 567 795 L551 858 L538 805Z');
  shade('M308 788 L338 748 Q357 754 371 766 C393 838 406 925 416 989 Q370 863 308 788Z');
  shade('M310 783 Q371 832 401 967 L463 1051 L524 993 L423 1126 L383 1191 L345 1224 L290 1257 Q325 1150 323 1076Z',ink);
  shade('M419 903 Q460 940 497 990 L508 978 L475 863 L462 925 L470 796 Q520 841 546 877 Q549 904 528 986 L467 1050 L446 1021 Z');
  shade('M541 702 Q612 718 620 727 C603 723 596 724 584 733 L637 813 L662 865 L596 755 Q573 718 541 702Z',ink);
  shade('M582 718 Q626 718 615 763 Q598 766 582 718Z');
  shade('M588 685 Q643 704 703 745 L683 776 Z');
  shade('M597 758 Q652 788 701 811 L806 898 L747 867 L695 826 L704 851 L671 815 L657 821 L661 858 Z',ink);
  shade('M657 821 L669 814 L704 850 L689 822 L729 841 L696 866 L669 831 L659 837 Z');
  shade('M661 766 L737 823 L816 859 L769 855 L785 874 L731 844 Z',ink);
  shade('M735 821 Q776 833 817 859 L761 859 L735 848 Z');
  shade('M592 835 Q609 845 635 887 Q581 906 546 967 Q580 857 592 835Z',ink);
  shade('M627 889 L665 867 L672 875 Z');
  shade('M593 935 Q638 897 699 881 L727 845 L799 895 L831 873 L799 905 L759 882 Q664 910 593 935 Z');

  // Right shoulder: preserve the slim light ribbon between the two folds.
  shade('M826 883 Q918 836 967 799 Q1020 756 1068 752 L1014 778 Q974 802 963 800 L915 831 Z');
  shade('M814 904 Q922 837 1021 805 Q1100 778 1117 787 Q1107 816 1031 842 L958 862 L898 891 L842 943 L884 894 Z');
  shade('M948 864 Q986 842 1005 826 Q1011 823 1024 827 L1055 834 Q1098 815 1117 789 L1116 812 Q1106 813 1053 836 Q994 844 948 864Z',ink);
  shade('M812 904 Q851 884 920 873 L976 865 L1082 846 Q1010 860 934 888 L868 920 L890 888 Q856 885 812 904Z',ink);
  shade('M939 895 Q996 864 1082 846 Q1009 873 934 911 Z');
  shade('M1080 846 Q1164 842 1182 882 Q1167 867 1146 860 Q1171 882 1189 956 Q1170 898 1156 885 Q1142 864 1080 846Z',ink);
  shade('M1148 859 Q1175 868 1185 881 Q1194 904 1187 939 L1174 890 Z');
  shade('M977 971 L1036 923 Q1042 917 1056 922 Q1038 961 1009 989 L1015 1015 L1041 975 L1003 1069 Z');
  shade('M976 972 L1004 1046 L1042 971 L1002 1080 Q1005 1053 976 972Z',ink);
  shade('M1002 1148 Q1028 1072 1047 983 Q1065 910 1078 922 Q1089 939 1088 980 L1043 1015 L1010 1141 Z');
  shade('M1153 1013 L1173 954 L1191 1000 Q1181 995 1153 1013Z');
  shade('M1192 1027 Q1213 1033 1218 1050 L1201 1095 L1190 1082 Z');
  shade('M1193 1082 Q1213 1058 1221 1041 Q1216 1065 1211 1081 Q1207 1101 1215 1126 Z',ink);
  shade('M1123 1059 Q1158 1032 1179 1029 Q1167 1062 1139 1120 L1130 1082 Z');
  shade('M1036 1185 Q1039 1140 1049 1114 L1089 1085 L1064 1115 L1050 1176 Z',ink);
  shade('M970 1257 Q1007 1201 1069 1164 L1139 1119 Q1109 1189 1060 1257 Z');
  shade('M1187 1147 Q1215 1195 1230 1257 L1177 1257 Z');
  shade('M1188 1123 Q1187 1195 1182 1256 L1173 1256 Z',ink);

  // Long tension folds radiating away from the crook of the raised arm.
  shade('M386 1196 Q423 1105 581 982 Q530 1058 513 1128 Q496 1144 474 1150Z');
  shade('M385 1197 L458 1159 L490 1117 L492 1138 L512 1129 Z',ink);
  shade('M411 1257 Q440 1192 606 1074 L571 1155 L546 1192 L472 1242Z');
  shade('M410 1257 Q450 1232 504 1209 L554 1183 L495 1257Z',ink);
  shade('M502 1257 L616 1177 Q644 1133 784 1068 L719 1149 L645 1216 L557 1257Z');
  shade('M719 1207 Q844 1097 863 1110 Q817 1161 782 1189 Z');
  shade('M875 1256 Q898 1197 926 1184 L969 1150 L951 1193 Q918 1226 907 1257Z');
  shade('M791 1257 L882 1179 Q892 1172 931 1170 L902 1197 L924 1190 L872 1257Z',ink);

  // Lettering follows the slope of the chest. The counters are left white.
  base('M697 1036 L716 970 L728 970 L727 975 Q735 966 745 970 C763 975 758 1004 742 1014 Q729 1022 717 1011 L710 1036 Z',ink);
  base('M721 995 C722 984 732 977 739 983 C748 990 739 1007 729 1005 Q718 1005 721 995Z');
  base('M753 1017 L771 952 L785 953 L766 1018Z',ink);
  base('M783 973 L796 974 L797 1002 L812 976 L822 977 L822 1003 L837 979 L850 981 L822 1025 L811 1023 L811 996 L796 1021 L785 1020Z',ink);
  base('M882 1016 L852 1010 C850 1021 863 1025 872 1017 L880 1025 C872 1037 846 1035 841 1019 C836 1003 848 981 866 983 Q888 985 882 1016Z',ink);
  base('M855 1001 Q859 990 868 995 Q873 997 871 1004 Z');
  base('M881 1035 L896 969 L908 971 L903 996 Q912 989 923 995 C941 1006 928 1042 909 1041 Q899 1041 894 1033 L893 1037Z',ink);
  base('M899 1018 C900 1006 911 1000 917 1007 C924 1015 916 1031 906 1028 Q898 1027 899 1018Z');

  // Left eyelet, cord and metal end.
  base('M717 800 C710 782 730 768 743 782 C752 790 747 809 734 810 Q720 812 717 800Z');
  line('M722 808 C711 801 715 783 724 779 C736 772 747 781 747 793 Q748 805 736 810',2.5);
  shade('M718 794 Q725 775 740 786 Q748 795 738 805 L721 804 Z');
  shade('M720 801 Q721 782 734 786 Q743 788 741 804 L736 811Z',ink);
  base('M739 805 C731 843 713 916 695 965 Q674 1029 666 1066 L645 1055 Q655 1009 677 940 Q701 854 722 797 Q726 789 735 793 Q741 796 739 805Z');
  line('M646 1056 C658 999 678 953 689 906 Q711 818 722 797 Q725 788 735 793 Q742 796 739 805',2.9);
  line('M739 805 C731 843 713 916 695 965 Q674 1029 666 1066',3.1);
  shade('M644 1054 L669 1062 L655 1118 Q654 1122 647 1120 L635 1116 L635 1110 Q628 1109 633 1100 Z',ink);
  shade('M647 1058 L664 1063 L653 1111 L634 1106 Z');
  shade('M658 1063 L664 1064 L652 1111 L637 1106 L649 1106 Z',graphite);
  glint('M648 1060 L652 1061 L640 1102 L651 1105 L650 1107 L636 1104 Z');
  line('M645 1056 Q658 1058 668 1064',2.7);

  // Right eyelet and the second lace bow out towards the shoulder.
  base('M922 853 C920 837 938 827 950 837 C965 851 950 872 933 866 Q924 863 922 853Z');
  line('M925 861 Q918 851 927 840 C934 831 946 831 953 839 Q963 852 948 864',2.5);
  shade('M925 852 Q930 834 946 839 Q955 845 951 857 L928 863 Z');
  shade('M926 857 Q929 839 942 841 Q953 842 950 859 L940 868 L928 864Z',ink);
  base('M927 853 C900 960 961 962 939 1104 L962 1112 C983 995 921 961 947 859 Q950 847 940 846 Q931 844 927 853Z');
  line('M939 1104 C961 962 900 960 927 853 Q930 844 940 846 Q950 847 947 859',2.7);
  line('M947 859 C921 961 983 995 962 1112',3.45);
  shade('M938 1101 Q953 1101 964 1109 L953 1161 Q952 1165 946 1164 L932 1160 L932 1155 L928 1152 Z',ink);
  shade('M941 1105 L958 1110 L950 1156 L931 1151Z');
  shade('M953 1109 L958 1110 L951 1157 L935 1153 L946 1150 Z',graphite);
  glint('M942 1107 L945 1108 L936 1148 L949 1151 L948 1154 L933 1151Z');
  line('M938 1103 Q952 1103 963 1109',2.8);
}

function drawSleeve({line,base,shade,hatch,glint}) {
  const ink='#18181b';
  const cuff='M177 572 Q205 523 217 492 Q222 480 239 484 C280 488 333 521 354 550 Q364 562 356 578 Q334 606 331 650';
  base(cuff+' L271 633 L217 591 Z');
  line('M177 572 Q205 523 217 492 Q222 480 239 484',3);
  line('M239 484 C280 488 333 521 354 550',3.1);
  line('M354 550 Q364 562 356 578 Q334 606 331 650',3.45);
  shade('M289 613 L328 529 Q371 559 356 578 Q335 610 331 650 Z');
  hatch('M185 568 Q205 532 224 488',1.1);
  hatch('M204 567 L241 486',1.25,'#4d4d50');
  hatch('M227 575 L265 492',1.15,'#4d4d50');
  hatch('M248 585 L288 504',1.3,'#4d4d50');
  hatch('M269 599 L308 518',1.25,'#4d4d50');
  hatch('M289 611 L327 531',1.35,'#4d4d50');
  hatch('M303 626 Q324 575 343 544',1.4,'#454549');
  hatch('M319 637 Q340 585 354 559',1.3,'#353538');
  glint('M241 489 L245 488 L204 569 Z');
  glint('M266 494 L270 494 L228 574 Z');
  glint('M289 505 L292 507 L249 584 Z');
  glint('M310 518 L312 520 L272 596 Z');

  const shoulder='M118 582 Q134 569 196 572 Q236 575 259 600 Q299 610 330 642 Q371 677 369 696';
  const inseam='M369 696 Q362 726 339 746 Q318 770 313 790 Q333 802 339 818 C351 881 344 937 365 990 Q392 1059 417 1099 Q438 1128 382 1202 L321 1257';
  const elbow='M294 1215 Q259 1198 231 1151 L164 1128 Q140 1122 116 1098 Q52 1036 33 1010 Q18 989 7 944';
  const forearm='M7 944 Q4 919 26 817 Q12 724 24 699 Q37 677 89 624 Q105 599 118 582';
  base(shoulder+inseam.slice(8)+' L288 1257 L294 1215'+elbow.slice(9)+forearm.slice(6)+' Z');
  line('M118 582 Q134 569 196 572 Q236 575 259 600',3.25);
  line('M259 600 Q299 610 330 642 Q371 677 369 696',3.65);
  line('M369 696 Q362 726 339 746 Q318 770 313 790',3.1);
  line('M118 582 Q105 599 89 624 Q37 677 24 699 Q12 724 26 817',3.05);
  line('M26 817 Q4 919 7 944 Q18 989 33 1010',3.3);
  line('M33 1010 Q52 1036 116 1098 Q140 1122 164 1128 L231 1151',3.25);
  line('M231 1151 Q259 1198 294 1215 L288 1257',3.25);
  line('M313 790 Q333 802 339 818 C351 881 344 937 365 990',2.5);
  line('M365 990 Q396 1074 416 1103',2.6);
  line('M94 682 Q120 677 130 667 L215 596 Q234 580 253 596',1.8);
  line('M165 879 Q242 807 339 746',1.6);
  line('M385 1199 Q343 1225 318 1257',1.6);

  // Cuff folds and the planes that catch light along the forearm.
  shade('M169 589 Q196 576 225 588 L201 609 Z');
  shade('M203 639 Q204 607 233 592 L229 616 Z');
  shade('M255 604 Q271 646 274 694 L243 650 Q242 646 255 604Z');
  shade('M299 632 Q348 689 349 715 Q359 706 366 691 Q366 719 341 742 L295 770 Q279 755 261 755 Q216 756 169 768 Q223 741 304 709 Q312 706 299 632Z');
  shade('M26 795 Q22 739 32 717 Q82 683 120 676 Q79 719 26 795 Z');
  shade('M30 876 L39 834 Q97 802 151 781 Q69 841 30 876 Z');
  shade('M163 881 Q229 819 345 735 Q323 755 313 789 Q300 783 296 790 L276 831 Q224 840 163 881Z',ink);
  shade('M300 803 Q312 819 305 835 C279 899 245 960 207 999 L193 1000 Q251 1023 271 1022 Q351 1021 388 1060 Q414 1089 419 1120 Q422 1142 391 1197 L321 1255 L289 1256 L295 1215 Q258 1195 232 1150 L159 1124 Q107 1086 33 1010 Q18 981 17 941 Q42 940 58 935 L144 888 L95 971 L112 948 L104 969 Q156 948 281 873 Z');
  shade('M26 998 Q58 1030 115 1060 L93 981 Q142 1015 235 1082 L400 1099 Q413 1097 394 1161 L416 1141 L386 1197 L368 1208 L383 1173 L328 1132 Q304 1177 295 1215 Q261 1203 232 1151 L157 1125 Q127 1116 82 1065 Q40 1024 26 998Z',ink);
  shade('M339 817 Q353 839 367 919 Q376 964 404 1040 L416 1107 Q379 1040 364 988 Q349 936 346 871Z',ink);
  shade('M364 936 Q393 965 420 996 Q450 1098 411 1147 Q424 1107 401 1063 Q363 982 364 936Z');
  shade('M348 872 Q359 930 386 1018 L414 1095 Q391 1061 364 988 Q353 954 348 872 Z',ink);
  line('M340 740 Q355 733 369 695',2.2);
  line('M421 1117 Q414 1147 385 1199',1.9);
}

// Paint the finished print once, retaining only the marks needed for the
// animated line plate. Both plates share the same paths and occlusion order.
function paintPortrait(canvas) {
  canvas.width=canvas.height=1254;
  const ctx=canvas.getContext('2d');
  ctx.lineCap=ctx.lineJoin='round';
  const ns='http://www.w3.org/2000/svg';
  const measuring=document.createElementNS(ns,'svg');
  measuring.setAttribute('aria-hidden','true');
  measuring.style.cssText='position:absolute;visibility:hidden;pointer-events:none;width:0;height:0;overflow:hidden';
  const ruler=document.createElementNS(ns,'path');
  measuring.append(ruler);document.body.append(measuring);
  const contours=[];
  function fill(d,col){
    const path=new Path2D(d);
    ctx.fillStyle=col;
    ctx.fill(path);
    return path;
  }
  function section(name,fn){
    function stroke(kind,d,width,col){
      ruler.setAttribute('d',d);
      const len=ruler.getTotalLength(), moves=(d.match(/[Mm]/g)||[]).length;
      const op={name,kind,col,width,len,moves};
      if(moves===1&&!/[zZ]/.test(d)&&len>7){
        // Build a tapered ribbon, keeping the turns and cusps of the stroke.
        const n=Math.ceil(len/3.2)+2, pts=[], left=[], right=[];
        const x=ruler.getBBox().x;
        for(let j=0;j<=n;j++)pts.push(ruler.getPointAtLength(len*j/n));
        for(let j=0;j<=n;j++){
          const pt=pts[j],u=pts[Math.max(0,j-1)],v=pts[Math.min(n,j+1)];
          const dx=v.x-u.x,dy=v.y-u.y;
          const lead=Math.min(1,j/(n*.17)),exit=Math.min(1,(n-j)/(n*.23));
          const heavy=.91+.17*Math.sin(Math.PI*(j/n)+x*.026);
          const r=width*.57*heavy*(.19+.81*Math.sqrt(lead*exit))/Math.max(.1,Math.hypot(dx,dy));
          left.push([pt.x-dy*r,pt.y+dx*r]);right.push([pt.x+dy*r,pt.y-dx*r]);
        }
        op.nib=[left,right];
        op.path=ribbon(op.nib,0,n);
        ctx.fillStyle=col;ctx.fill(op.path);
      }else{
        op.path=new Path2D(d);
        ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke(op.path);
      }
      contours.push(op);
    }
    fn({
      // Draw the lashes, iris rings, pupils and catchlights before any grey tones.
      eye(at,d,col='#fdfdfb',mono=col){
        contours.push({kind:'eye',path:fill(d,col),enter:at,col:mono});
      },
      base(d,col='#f8f8f6'){
        if(/^#(fff$|f[0-9a-f]f[0-9a-f]f[0-9a-f]$)/i.test(col)){
          contours.push({kind:'paper',path:fill(d,col==='#fff'?col:'#fafaf8')});
        }else fill(d,col);
      },
      line:(d,w=2.5,c='#18181b')=>stroke('line',d,w,c),
      hatch:(d,w=1.1,c='#747478')=>stroke('hatch',d,w,c),
      shade:(d,c='#9d9da0')=>fill(d,c),
      glint:(d,c='#fdfdfb')=>fill(d,c)
    });
  }
  section('lining',lining);
  section('back',backHair);
  section('face',drawFace);
  section('bangs',frontHair);
  section('hood',drawHood);
  section('pin',drawPin);
  section('hand',drawHand);
  section('coat',drawCoat);
  section('sleeve',drawSleeve);
  measuring.remove();
  return contours;
}

function ribbon([left,right],a,b){
  const path=new Path2D();
  path.moveTo(...left[a]);
  for(let j=a+1;j<=b;j++)path.lineTo(...left[j]);
  for(let j=b;j>=a;j--)path.lineTo(...right[j]);
  path.closePath();
  return path;
}

// The fragments are windows onto the original ink, not a second set of
// paths. Their coordinates stay fixed as the gaps on either side close.
function makeOpening(poster,canvas,print){
  const contours=paintPortrait(print);
  const N=print.width, duration=5800;
  canvas.width=canvas.height=N;
  const ctx=canvas.getContext('2d');
  ctx.lineCap=ctx.lineJoin='round';

  // Entry times in ms, in each layer's original line order. Leave the face,
  // paired ears and other giveaways until the scattered pieces have settled.
  const beats={
    lining:[7340],
    hand:[7050,6810,5440,7600,6200,7430,5910,7900,6630,5130,6470,4580,6910,8170],
    sleeve:[7380,6660,7130,7580,6400,7710,8340,8030,8690,9090,6370,7530,6140,7320,8620,4860,5870],
    hood:[8130,8740,8520,7490,6840,8010,8720,9280,7090,8090,6550,6130,7710,7790,7210,5930,8270,9230,6940,5880],
    pin:[8510,8620,8750,8860,8420,9540,9700],
    coat:[
      7020,6280,7840,8060,6710,7880,8640,8100,7570,
      7190,6610,6850,7300,6390,5270,6240,7510,8120,5730,6710,7620,7850,8420,
      8900,8680,9090,6500,9240,8560,8910,5650
    ],
    back:[6650,5590,7850,8290,7510,7090,8250,6470,7690,7930,8430,7780,7420,8090,6810,7230,7860,8360],
    bangs:[
      7350,6370,7160,7720,6420,8110,7490,8010,8460,8870,
      8040,7290,7730,8320,6860,7710,7460,8330,8590,6820,9030,
      6820,8160,8540,7040,7330,7950,6080,7860,8490,
      7720,8270,7980,7140,8130,8750,7660,7590,8980,8530,7960,7240,6790,7520,8860,9160,8310
    ],
    face:[
      7800,8530,7300,8270,8690,9010,8980,9220,8310,
      7440,7850,7680,8050,7810,8190,7980,8360,
      7680,7920,8020,8230,7850,8120,8330,8490,8680,8770,
      7810,8010,8150,8360,7990,8200,8390,8440,8590,8730,8810,
      9260,9700,9890,10080,10240
    ]
  };
  const lines={};
  for(const name of Object.keys(beats)){
    lines[name]=contours.filter(op=>op.kind==='line'&&op.name===name);
    lines[name].forEach((op,i)=>{op.enter=beats[name][i]??10400});
  }
  let hatch=0;
  for(const op of contours){
    if(op.kind==='hatch')op.enter=9550+65*hatch++;
  }

  // Time, layer, line (one-based), position along that line, visible length.
  // Each beat jumps to a different part of the page. No construction circle,
  // centre axis or facial feature is visible in the opening seconds.
  function mark(at,layer,line,position,length){
    const op=lines[layer][line-1];
    // Extend the first few glimpses around their original centres.
    const span=Math.min(op.len,at<3200?Math.round(length*1.4):length);
    const start=Math.max(0,Math.min(op.len-span,Math.round(position*op.len-span/2)));
    op.mark={at,start,end:start+span};
  }
  mark(   0,'coat',   2,.39,31);
  mark( 580,'hand',   2,.31,26);
  mark(1190,'hood',  15,.57,33);
  mark(1660,'sleeve', 2,.43,24);
  mark(2080,'coat',  19,.58,36);
  mark(2420,'hood',   4,.63,27);
  mark(2710,'sleeve',11,.55,34);
  mark(2960,'bangs', 40,.46,25);
  mark(3210,'coat',  25,.32,41);
  mark(3420,'hand',   1,.54,30);
  mark(3610,'coat',  17,.52,37);
  mark(3780,'hood',   1,.48,26);
  mark(3970,'sleeve', 9,.35,48);
  mark(4110,'bangs', 16,.36,28);
  mark(4270,'coat',  12,.51,47);
  mark(4430,'hood',   9,.62,39);
  mark(4620,'sleeve', 6,.39,34);
  mark(4780,'coat',  29,.47,45);
  mark(4920,'bangs',  1,.42,38);
  mark(5060,'hood',  14,.38,53);
  mark(5240,'coat',  21,.57,48);
  mark(5360,'sleeve', 4,.61,32);
  mark(5510,'hand',   6,.29,46);
  mark(5680,'hood',  10,.64,57);

  function ink(op,ms){
    const {mark,enter,len}=op;
    if(ms<(mark?mark.at:enter))return;
    // Uncover the actual ribbon. A fragment stays put while both ends open.
    const t=Math.min(1,Math.max(0,(ms-enter)/(320+Math.min(610,len*1.65))));
    const progress=1-(1-t)**3;
    const first=mark?mark.start*(1-progress):0;
    const last=mark?mark.end+(len-mark.end)*progress:len*progress;
    const color=op.col==='#fafaf8'?'#222225':op.col;
    if(op.nib){
      ctx.fillStyle=color;
      if(t===1){ctx.fill(op.path);return}
      const n=op.nib[0].length-1;
      ctx.fill(ribbon(op.nib,Math.floor(n*first/len),Math.ceil(n*last/len)));
    }else{
      ctx.strokeStyle=color;ctx.lineWidth=op.width;
      if(t<1&&op.moves===1)ctx.setLineDash([last,len+1]);
      ctx.stroke(op.path);ctx.setLineDash([]);
    }
  }
  function outline(ms){
    ctx.clearRect(0,0,N,N);
    for(const op of contours){
      if(op.kind==='paper'){
        ctx.fillStyle='#fafaf8';ctx.fill(op.path);
      }else if(op.kind==='eye'){
        if(ms>=op.enter){ctx.fillStyle=op.col;ctx.fill(op.path)}
      }else ink(op,ms);
    }
  }
  // Shorter eased sweep; the overall opening still lasts 5800 ms.
  const scanDuration=1250, scanStart=duration-scanDuration;
  let previous=-1;
  function advance(elapsed){
    if(elapsed<scanStart){
      const frame=Math.floor(elapsed*12/1000);
      if(frame===previous)return;
      previous=frame;
      const t=frame*1000/12/scanStart;
      outline(11136*t*(.875+.125*t));
      return;
    }
    if(!poster.classList.contains('scan')){
      outline(11136);
      // Start the moving strips under the mask and keep them running into the hold.
      poster.classList.add('scan','ready');
    }
    // The whole print and its soft reflection share a viewport-relative edge.
    // Both enter and leave offscreen, so finishing the sweep changes no pixels.
    const p=(elapsed-scanStart)/scanDuration, wave=2*Math.PI*p;
    // Common ease-in-out (cubic) curve, with a gentle wobble for the shimmer.
    const sweep=p<.5?4*p*p*p:1-((2-2*p)**3)/2;
    const edge=-12+124*sweep+3.2*Math.sin(wave)+.32*Math.sin(3*wave);
    poster.style.setProperty('--edge',edge+'%');
    poster.style.setProperty('--lean',.85*Math.sin(2*wave)+'deg');
    poster.style.setProperty('--glint',(.63+.14*Math.cos(2*wave))*Math.min(1,p*8,(1-p)*8));
  }
  return {duration,advance,reset(){previous=-1;advance(0)}};
}

(() => {
'use strict';
const $=sel=>document.querySelector(sel);
const poster=$('#poster'),home=$('#home'),entry=$('#enter'),rail=$('#train'),city=$('#night');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const night=createNight(city), train=createTrain(rail);
const ink=makeOpening(poster,$('#portrait'),$('#paint'));
const clamp=x=>Math.min(1,Math.max(x,0)), ease=x=>x*x*(3-2*x);
const hold=3000;
let phase, frame, startTime, departure;

function layoutPoster(){
  const w=poster.clientWidth,h=poster.clientHeight;
  const rise=w<=h ? .24 : .343;
  poster.style.setProperty('--slope',-Math.atan2(h*rise,w)+'rad');
}
function ready(skip){
  phase='ready';
  poster.style.setProperty('--hold',hold+'ms');
  poster.className=skip?'ready skip':'ready';
  entry.disabled=false;
  // There is no second reveal: hold the completed scene for three seconds.
  departure=setTimeout(board,hold);
}
function opening(now){
  if(phase!=='drawing')return;
  startTime??=now;
  const t=now-startTime;
  if(t>=ink.duration){ready(false);return}
  ink.advance(t);
  frame=requestAnimationFrame(opening);
}
function reset(){
  clearTimeout(departure);
  cancelAnimationFrame(frame);
  night.stop();
  phase='drawing';startTime=null;
  home.classList.remove('on');home.setAttribute('inert','');
  poster.hidden=false;poster.inert=false;
  poster.className='skip';poster.style.cssText='';
  entry.disabled=true;city.style.transform='';
  ink.reset();layoutPoster();
  if(reduced.matches){ready(true);return}
  poster.className='';
  frame=requestAnimationFrame(opening);
}
function arrive(){
  phase='night';
  city.style.transform='';
  poster.hidden=true;poster.inert=true;
  rail.hidden=true;train.clear();
  home.removeAttribute('inert');
  home.focus({preventScroll:true});
}
function passage(now){
  if(phase!=='train')return;
  startTime??=now;
  const elapsed=now-startTime;
  if(reduced.matches){
    const t=clamp(elapsed/850);
    rail.style.opacity=Math.min(1,t*5,(1-t)*5);
    train.draw(.5);
    poster.style.opacity=1-.5*clamp(t*5)-.5*clamp((t-.54)*5);
    if(t>=1){arrive();return}
  }else{
    const t=train.progress(elapsed);
    if(t>=1){arrive();return}
    const {lead,covered}=train.draw(t);
    // The exposed left side is opaque. Only the windows see the double exposure.
    const mix=(1-ease(clamp((covered-.1)/.56)))*.55;
    if(lead>0){
      const edge=Math.round(lead)+2;
      const mask=\`linear-gradient(to right,#000 \${edge}px,rgba(0,0,0,\${mix}) \${edge}px)\`;
      poster.style.webkitMaskImage=mask;poster.style.maskImage=mask;
    }else{
      poster.style.webkitMaskImage='none';poster.style.maskImage='none';
      poster.style.opacity=mix;
    }
    const reveal=ease(clamp((covered-.35)/.65));
    city.style.transform=reveal===1?'':\`scale(\${1+.085*(1-reveal)})\`;
  }
  frame=requestAnimationFrame(passage);
}
function board(){
  if(phase==='drawing'){
    cancelAnimationFrame(frame);ready(true);return;
  }
  if(phase!=='ready')return;
  clearTimeout(departure);
  phase='train';startTime=null;
  entry.blur();poster.inert=true;
  home.classList.add('on');
  night.start();
  rail.hidden=false;rail.style.opacity='';
  train.prepare();
  frame=requestAnimationFrame(passage);
}
city.addEventListener('click',e=>{
  if(phase!=='night')return;
  const rect=city.getBoundingClientRect();
  night.interact(e.clientX-rect.left,e.clientY-rect.top);
});
poster.addEventListener('click',board);
document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if((phase==='drawing'||phase==='ready')&&(e.key==='Enter'||e.key===' ')){
    e.preventDefault();board();
  }else if(phase==='night'&&e.code==='KeyR')reset();
});
let resizeFrame;
window.addEventListener('resize',()=>{
  cancelAnimationFrame(resizeFrame);
  resizeFrame=requestAnimationFrame(now=>{
    if(phase!=='night')layoutPoster();
    if(phase==='train'){
      const ratio=train.prepare();
      if(startTime!==null&&!reduced.matches)startTime=now-(now-startTime)*ratio;
      train.draw(reduced.matches ? .5 : train.progress(startTime===null?0:now-startTime));
    }
    if(phase==='night'||phase==='train')night.resize();
  });
});
function checkVisibility(){
  if(phase!=='night'&&phase!=='train')return;
  if(document.hidden)night.stop();else night.start();
}
document.addEventListener('visibilitychange',checkVisibility);
reduced.addEventListener('change',()=>{
  if(reduced.matches&&phase==='drawing'){cancelAnimationFrame(frame);ready(true)}
  if(reduced.matches&&phase==='train'){cancelAnimationFrame(frame);arrive()}
  checkVisibility();
});
reset();
})();
<\/script>
</body>
</html>
`,c=e({name:`About`,setup(){let{t:e}=r(),c=i(()=>s.replace(/\{\{(\w+)\}\}/g,(t,n)=>(n===`lang`?document.documentElement.lang:e(`about.${n}`)).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`"`,`&quot;`)));return()=>t(`main`,{class:o.page},[t(`iframe`,{class:o.scene,title:e(`about.title`),sandbox:`allow-scripts`,srcdoc:c.value,"data-testid":`about-scene`},null),t(`a`,{class:o.version,href:a.links.github,target:`_blank`,rel:`noopener noreferrer`,"data-testid":`about-version`},[n(`plweb2 v`),a.version,n(` (`),a.buildHash,n(`) `),t(`span`,{"aria-hidden":`true`},[n(`↗`)])])])}});export{c as default};