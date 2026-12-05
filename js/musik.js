/* Musik latar dan efek suara Si Robo Bolu.
   Dibuat langsung dengan Web Audio API (tanpa berkas audio), jadi bebas hak cipta dan ringan.
   Suasana musik menyesuaikan halaman: "tenang" untuk Beranda, Materi, Kamus, dan Skor;
   "semangat" untuk Misi Bolu. Musik mati secara bawaan dan baru berbunyi setelah tombol ditekan. */
var Musik=(function(){
  var ctx=null,master=null,noiseBuf=null,timer=null;
  var on=false,mood="tenang",pending=null,step=0,nextT=0,btns=[],wantStart=false;
  var KEY="robobolu.musik";
  var CHORD=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]];   /* C, Am, F, G */
  var ROOT=[36,33,29,31];
  var MOOD={
    tenang:{bpm:84,lead:"triangle",leadVol:.11,arp:[0,1,2,1,0,1,2,1],oct:12,bass:[1,0,0,0,1,0,0,0],hat:false},
    semangat:{bpm:120,lead:"square",leadVol:.045,arp:[0,1,2,1,2,1,2,0],oct:12,bass:[1,0,1,0,1,0,1,1],hat:true}
  };
  function hz(m){return 440*Math.pow(2,(m-69)/12)}
  function tone(f,t,d,type,vol,lp){
    var o=ctx.createOscillator(),g=ctx.createGain(),out=g;
    o.type=type;o.frequency.setValueAtTime(f,t);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);
    if(lp){var fl=ctx.createBiquadFilter();fl.type="lowpass";fl.frequency.value=lp;g.connect(fl);out=fl}
    out.connect(master);o.start(t);o.stop(t+d+0.05);
  }
  function hat(t){
    var s=ctx.createBufferSource(),g=ctx.createGain(),h=ctx.createBiquadFilter();
    s.buffer=noiseBuf;h.type="highpass";h.frequency.value=7000;
    g.gain.setValueAtTime(0.025,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.05);
    s.connect(h);h.connect(g);g.connect(master);s.start(t);s.stop(t+0.06);
  }
  function play(i,t){
    var M=MOOD[mood],pos=i%8,bar=Math.floor(i/8)%4,ch=CHORD[bar];
    var n=ch[M.arp[pos]%3]+M.oct,eighth=60/M.bpm/2;
    tone(hz(n),t,eighth*(mood==="tenang"?1.7:0.9),M.lead,M.leadVol,mood==="semangat"?2400:null);
    if(M.bass[pos])tone(hz(ROOT[bar]+(mood==="semangat"&&pos%4===2?7:0)),t,eighth*1.6,"sine",.2);
    if(M.hat&&pos%2===1)hat(t);
  }
  function tick(){
    if(!ctx)return;
    while(nextT<ctx.currentTime+0.15){
      if(step%8===0&&pending){mood=pending;pending=null}
      play(step,nextT);
      nextT+=60/MOOD[mood].bpm/2;step++;
    }
  }
  function ui(){
    btns.forEach(function(btn){
      btn.setAttribute("aria-pressed",on?"true":"false");
      btn.classList.toggle("on",on);
      btn.setAttribute("aria-label","Musik latar: "+(on?"nyala. Tekan untuk mematikan":"mati. Tekan untuk menyalakan"));
      var s=btn.querySelector(".mst");if(s)s.textContent=on?"On":"Off";
    });
  }
  function save(){try{localStorage.setItem(KEY,on?"1":"0")}catch(e){}}
  function start(){
    var AC=window.AudioContext||window.webkitAudioContext;
    if(!AC){return false}
    if(!ctx){
      ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
      noiseBuf=ctx.createBuffer(1,ctx.sampleRate*0.1,ctx.sampleRate);
      var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    }
    if(ctx.resume)ctx.resume();
    on=true;wantStart=false;step=0;nextT=ctx.currentTime+0.08;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.5,ctx.currentTime,0.08);
    if(!timer)timer=setInterval(tick,30);
    return true;
  }
  function stop(){
    on=false;
    if(ctx&&master){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,0.05)}
    if(timer){clearInterval(timer);timer=null}
  }
  function toggle(){
    if(on)stop();else if(!start()){on=false}
    save();ui();
  }
  function setMood(m){if(!MOOD[m])return;if(!on){mood=m;pending=null}else if(m!==mood)pending=m}
  function sfx(name){
    if(!on||!ctx)return;
    var t=ctx.currentTime+0.01,seq;
    if(name==="langkah"){tone(520,t,0.07,"square",.035,1800);return}
    if(name==="salah"){tone(196,t,0.2,"sawtooth",.05,900);tone(147,t+0.17,0.28,"sawtooth",.05,900);return}
    if(name==="benar")seq=[72,76,79,84];
    else if(name==="menang")seq=[60,64,67,72,76,79,84];
    else return;
    seq.forEach(function(m,i){tone(hz(m),t+i*(name==="menang"?0.1:0.08),0.22,"triangle",.14)});
  }
  function init(button){
    btns=Array.prototype.slice.call(button.length!==undefined?button:[button]);
    btns.forEach(function(b){b.addEventListener("click",toggle)});
    var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
    if(saved==="1"){
      /* Peramban melarang suara sebelum ada sentuhan, jadi musik dinyalakan pada sentuhan pertama. */
      wantStart=true;
      btns.forEach(function(btn){btn.classList.add("on");btn.setAttribute("aria-pressed","true");var s=btn.querySelector(".mst");if(s)s.textContent="On"});
      var go=function(){document.removeEventListener("pointerdown",go,true);if(wantStart&&!on){start();ui()}};
      document.addEventListener("pointerdown",go,true);
    }else ui();
    document.addEventListener("visibilitychange",function(){
      if(!ctx||!on)return;
      if(document.hidden)ctx.suspend();else ctx.resume();
    });
  }
  return {init:init,mood:setMood,sfx:sfx,toggle:toggle,isOn:function(){return on}};
})();
