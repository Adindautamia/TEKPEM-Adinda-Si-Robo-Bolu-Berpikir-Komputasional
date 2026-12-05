/* Nama pemain, riwayat permainan (format CSV), dan jendela Bantuan Penggunaan.
   GitHub Pages hanya menyajikan berkas statis, jadi riwayat disimpan di penyimpanan peramban (localStorage)
   pada perangkat yang dipakai, lalu dapat diunduh atau disalin sebagai berkas .csv. */
var Pemain=(function(){
  var KEYN="robobolu.nama",KEYR="robobolu.riwayat",MAXR=500;
  var name="",runId=Date.now(),mem=[];
  var nm,nf,ni,ne,nb,hm,hd,lastFocus=null,ready=false;

  function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function clean(s){return String(s).replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,30)}
  function list(){var t=lsGet(KEYR);if(t){try{var a=JSON.parse(t);if(Array.isArray(a))return a}catch(e){}}return mem}
  function put(a){mem=a;lsSet(KEYR,JSON.stringify(a))}
  function p2(n){return (n<10?"0":"")+n}
  function fmt(iso){var d=new Date(iso);if(isNaN(d))return iso;return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())+" "+p2(d.getHours())+":"+p2(d.getMinutes())+":"+p2(d.getSeconds())}

  /* Simpan atau perbarui catatan permainan yang sedang berjalan (dipanggil setiap soal dijawab benar). */
  function record(){
    var keys=Object.keys(got);if(!keys.length||!name)return;
    var sc=total(),done=keys.length;
    var rec={id:runId,t:new Date().toISOString(),n:name,l:LV.map(function(_,i){return i in got?got[i]*10:""}),s:sc,d:done,
      st:done<LV.length?"Belum selesai":(sc>=70?"Tuntas":"Belum tuntas")};
    var a=list().slice(),k=-1;
    for(var i=0;i<a.length;i++)if(a[i].id===runId){k=i;break}
    if(k>=0)a[k]=rec;else a.push(rec);
    if(a.length>MAXR)a=a.slice(-MAXR);
    put(a);
  }
  function newRun(){runId=Date.now()}

  /* ----- CSV ----- */
  function q(v){
    v=String(v==null?"":v);
    if(/^[=+\-@\t\r]/.test(v))v="'"+v;               /* cegah rumus di Excel */
    if(/[",\n\r;]/.test(v))v='"'+v.replace(/"/g,'""')+'"';
    return v;
  }
  function csv(){
    var h=["waktu","nama"];for(var i=1;i<=LV.length;i++)h.push("poin_level_"+i);
    h=h.concat(["skor_total","level_selesai","status"]);
    var rows=[h.map(q).join(",")];
    list().forEach(function(r){
      var row=[fmt(r.t),r.n].concat(r.l||[]).concat([r.s,r.d,r.st]);
      rows.push(row.map(q).join(","));
    });
    return "﻿"+rows.join("\r\n")+"\r\n";
  }
  function download(){
    var blob=new Blob([csv()],{type:"text/csv;charset=utf-8"}),u=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=u;a.download="riwayat_si_robo_bolu.csv";document.body.appendChild(a);a.click();
    setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},500);
  }
  function copy(done){
    var t=csv().replace("﻿","");
    function fallback(){
      var ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}
      document.body.removeChild(ta);done(ok);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){done(true)},fallback);else fallback();
  }

  /* ----- Panel riwayat di halaman Skor ----- */
  var confirmDel=false;
  function renderRiwayat(){
    var box=document.getElementById("rw");if(!box)return;
    box.innerHTML="";confirmDel=false;
    var a=list().slice().reverse(),h=el("h3",null,"Riwayat Permainan");box.appendChild(h);
    box.appendChild(el("p","rnote","Disimpan di perangkat ini dalam format CSV. Unduh berkasnya untuk membuka di Excel atau Google Sheets."));
    if(!a.length){box.appendChild(el("p","rempty","Belum ada riwayat. Jawab soal level pertama dengan benar untuk memulai."))}
    else{
      var wrap=el("div","twrap"),t=el("table"),hd=el("thead");
      hd.innerHTML="<tr><th>Waktu</th><th>Nama</th><th>Level</th><th>Skor</th><th>Status</th></tr>";t.appendChild(hd);
      var tb=el("tbody");
      a.slice(0,8).forEach(function(r){
        var tr=el("tr");
        [fmt(r.t),r.n,r.d+"/"+LV.length,r.s,r.st].forEach(function(x){tr.appendChild(el("td",null,String(x)))});
        tb.appendChild(tr);
      });
      t.appendChild(tb);wrap.appendChild(t);box.appendChild(wrap);
      if(a.length>8)box.appendChild(el("p","rnote","Menampilkan 8 terbaru dari "+a.length+" catatan. Berkas CSV memuat semuanya."));
    }
    var bx=el("div","sbtn"),msg=el("p","rmsg");msg.setAttribute("aria-live","polite");
    var d=el("button","btn","Unduh CSV");d.onclick=function(){if(!list().length){msg.textContent="Belum ada riwayat untuk diunduh.";return}download();msg.textContent="Berkas riwayat_si_robo_bolu.csv diunduh. Jika tidak muncul, pakai tombol Salin CSV."};
    var c=el("button","btn alt","Salin CSV");c.onclick=function(){if(!list().length){msg.textContent="Belum ada riwayat untuk disalin.";return}copy(function(ok){msg.textContent=ok?"CSV disalin. Tempel di Excel atau Google Sheets.":"Tidak bisa menyalin di perangkat ini."})};
    var x=el("button","btn alt","Hapus riwayat");
    x.onclick=function(){
      if(!confirmDel){confirmDel=true;x.textContent="Yakin hapus semua?";msg.textContent="Tekan sekali lagi untuk menghapus semua riwayat di perangkat ini.";return}
      put([]);renderRiwayat();
    };
    bx.appendChild(d);bx.appendChild(c);if(a.length)bx.appendChild(x);
    box.appendChild(bx);box.appendChild(msg);
  }

  /* ----- Jendela nama pemain ----- */
  function trap(e,dlgEl,modalEl){
    if(e.key!=="Tab")return;
    var f=Array.prototype.filter.call(modalEl.querySelectorAll("button,input,[href]"),function(b){return !b.disabled&&!b.hidden&&b.offsetParent!==null});
    if(!f.length)return;
    var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
  function updUI(){
    var p=document.getElementById("pemain");
    if(p){p.hidden=!name;var b=p.querySelector("b");if(b)b.textContent=name}
  }
  function openName(cancelable){
    lastFocus=document.activeElement;ne.textContent="";nb.hidden=!cancelable;
    ni.value=name||lsGet(KEYN)||"";nm.hidden=false;ni.focus();ni.select();
  }
  function closeName(){nm.hidden=true;if(lastFocus&&lastFocus.focus&&name)try{lastFocus.focus()}catch(e){}}
  function submitName(e){
    e.preventDefault();
    var v=clean(ni.value);
    if(!v){ne.textContent="Tulis namamu dulu ya.";ni.focus();return}
    var changed=name&&v!==name;
    name=v;lsSet(KEYN,v);updUI();closeName();
    if(changed){got={};cur=0;prog=[];newRun();show("beranda")}
  }

  /* ----- Jendela bantuan ----- */
  function openHelp(){lastFocus=document.activeElement;hm.hidden=false;hd.scrollTop=0;hd.focus({preventScroll:true})}
  function closeHelp(){if(hm.hidden)return;hm.hidden=true;if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}

  function init(){
    nm=document.getElementById("nmodal");nf=document.getElementById("nform");ni=document.getElementById("nama");
    ne=document.getElementById("nerr");nb=document.getElementById("nbatal");
    hm=document.getElementById("hmodal");hd=document.getElementById("hdlg");
    nf.addEventListener("submit",submitName);
    nb.onclick=function(){closeName()};
    nm.addEventListener("keydown",function(e){
      trap(e,nf,nm);
      if(e.key==="Escape"&&!nb.hidden)closeName();
    });
    Array.prototype.forEach.call(document.querySelectorAll(".bantuan"),function(b){b.onclick=function(){if(typeof setMenu==="function")setMenu(false);openHelp()}});
    document.getElementById("hclose").onclick=closeHelp;
    hm.addEventListener("keydown",function(e){trap(e,hd,hm);if(e.key==="Escape")closeHelp()});
    hm.addEventListener("click",function(e){if(e.target===hm)closeHelp()});
    var g=document.getElementById("ganti");if(g)g.onclick=function(){openName(true)};
    ready=true;updUI();openName(false);
  }
  return {init:init,record:record,newRun:newRun,renderRiwayat:renderRiwayat,name:function(){return name},csv:csv};
})();
