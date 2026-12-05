var IMG={
 "i_bantuan":"assets/img/i_bantuan.png",
 "wave":"assets/img/wave.png",
 "book":"assets/img/book.png",
 "trophy":"assets/img/trophy.png",
 "head":"assets/img/head.png",
 "i_materi_buku":"assets/img/i_materi_buku.png",
 "i_kamus_pencarian":"assets/img/i_kamus_pencarian.png",
 "i_misi_robot":"assets/img/i_misi_robot.png",
 "i_skor_trofi":"assets/img/i_skor_trofi.png",
 "i_algoritma":"assets/img/i_algoritma.png",
 "i_dekomposisi":"assets/img/i_dekomposisi.png",
 "i_abstraksi":"assets/img/i_abstraksi.png",
 "i_pengenalan_pola":"assets/img/i_pengenalan_pola.png",
 "i_bintang_misi":"assets/img/i_bintang_misi.png",
 "i_lock":"assets/img/i_lock.png",
 "i_centang":"assets/img/i_centang.png",
 "i_pencarian":"assets/img/i_pencarian.png",
 "i_menu_hamburger":"assets/img/i_menu_hamburger.png",
 "i_beranda":"assets/img/i_beranda.png",
 "i_ulang":"assets/img/i_ulang.png",
 "i_play":"assets/img/i_play.png",
 "i_panah_kanan":"assets/img/i_panah_kanan.png",
 "i_kilau_empat_sudut":"assets/img/i_kilau_empat_sudut.png",
 "i_bohlam":"assets/img/i_bohlam.png",
 "i_confetti":"assets/img/i_confetti.png",
 "i_arah_atas":"assets/img/i_arah_atas.png",
 "i_arah_kiri":"assets/img/i_arah_kiri.png",
 "i_arah_kanan":"assets/img/i_arah_kanan.png",
 "i_info":"assets/img/i_info.png",
 "i_chevron_kanan":"assets/img/i_chevron_kanan.png"
};
function I(n,c,a){return "<img"+(c?" class='"+c+"'":"")+" src='"+IMG[n]+"' alt='"+(a||"")+"' draggable='false'>"}
document.querySelectorAll("img[data-i]").forEach(function(i){i.src=IMG[i.dataset.i]});
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

/* ===== Halaman dan menu (menu berbeda untuk tiap halaman) ===== */
var LABEL={beranda:"Beranda",materi:"Materi",kamus:"Kamus",misi:"Misi Bolu",skor:"Skor"};
var NICON={beranda:"i_beranda",materi:"i_materi_buku",kamus:"i_kamus_pencarian",misi:"i_misi_robot",skor:"i_skor_trofi"};
var NAVMAP={materi:["beranda","kamus","misi"],kamus:["beranda","materi","misi"],misi:["beranda","materi","kamus","skor"],skor:["beranda","materi","kamus","misi"]};
var nav=document.getElementById("nav"),menuEl=document.getElementById("menu"),burger=document.getElementById("burger"),gen=0;
function setMenu(open){menuEl.classList.toggle("open",open);burger.setAttribute("aria-expanded",open?"true":"false")}
burger.onclick=function(){setMenu(!nav.classList.contains("open"))};
function show(id){
 gen++;running=false;closeModal(true);setMenu(false);Musik.mood(id==="misi"?"semangat":"tenang");
 Object.keys(LABEL).forEach(function(k){document.getElementById(k).classList.toggle("on",k===id)});
 var list=NAVMAP[id]||[];nav.innerHTML="";
 list.forEach(function(k){var b=el("button");b.innerHTML=I(NICON[k],"")+"";b.appendChild(document.createTextNode(LABEL[k]));b.onclick=function(){show(k)};nav.appendChild(b)});
 window.scrollTo(0,0);
 if(id==="skor")renderSkor();
 if(id==="misi"){init();tabs()}
 if(id==="materi")renderMateri();
}
document.getElementById("logo").onclick=function(){show("beranda")};
document.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){show(b.dataset.go)}});

/* ===== Materi ===== */
var MT=[
 {id:"bk",label:"Berpikir Komputasional",icon:"i_bohlam"},
 {id:"al",label:"Algoritma",icon:"i_algoritma"},
 {id:"ur",label:"Urutan (Sequence)",icon:"i_panah_kanan"},
 {id:"pl",label:"Perulangan (Loop)",icon:"i_ulang"},
 {id:"kp",label:"Keputusan (If-Then)",icon:"i_info"}
];
var PIL=[
 ["p1","i_dekomposisi","Dekomposisi","Memecah masalah besar","Menyiapkan pameran kelas terasa berat. Pecah jadi tugas kecil: dekorasi, dokumentasi, konsumsi, jadwal jaga. Tiap bagian lebih mudah dikerjakan dan dibagi ke teman."],
 ["p2","i_pengenalan_pola","Pengenalan Pola","Mencari kesamaan","Membuat teh dan kopi sama-sama diawali merebus air lalu menuang ke gelas. Karena polanya sama, cukup membuat satu langkah dasar dan memakainya lagi."],
 ["p3","i_abstraksi","Abstraksi","Ambil yang penting, buang detail","Peta jalur transportasi hanya menampilkan stasiun dan garis jalur. Gedung dan pohon sengaja tidak digambar supaya peta mudah dibaca."],
 ["p4","i_algoritma","Algoritma","Langkah berurutan yang jelas","Mencuci tangan: basahi tangan, pakai sabun, gosok 20 detik, bilas, keringkan. Kalau urutannya tertukar, hasilnya salah."]
];
var MC={
 al:["Algoritma: langkah berurutan yang jelas","Algoritma adalah langkah-langkah berurutan untuk menyelesaikan masalah. Contoh: resep mi instan, atau mencuci tangan (basahi tangan, pakai sabun, gosok 20 detik, bilas, keringkan). Kalau urutannya tertukar, hasilnya salah. Komputer juga begitu."],
 ur:["Urutan (Sequence)","Perintah dijalankan dari atas ke bawah, satu per satu. Contoh: pakai kaus kaki dulu, baru sepatu. Di Misi Bolu, urutan tombol yang kamu tekan menentukan ke mana Bolu berjalan."],
 pl:["Perulangan (Loop)","Satu perintah diulang beberapa kali, misalnya Maju ×4, supaya langkah yang sama tidak ditulis berkali-kali. Contoh: menyapu setiap sudut kelas, ulangi 4 kali. Di Misi Bolu, pilih angka pada kotak Ulangi."],
 kp:["Keputusan (If-Then)","Memilih langkah berdasarkan syarat, misalnya “jika jalan sepi, seberang”. Contoh lain: jika hujan, bawa payung. Pada Level 8, Bolu harus memilih belok kalau tembok ada di depan."]
};
var mcur="bk";
function renderMateri(){
 var s=document.getElementById("mside");s.innerHTML="";
 MT.forEach(function(m){
  var b=el("button",m.id===mcur?"on":"");b.setAttribute("role","tab");b.setAttribute("aria-selected",m.id===mcur?"true":"false");
  b.innerHTML=I(m.icon,"");b.appendChild(document.createTextNode(m.label));
  b.onclick=function(){mcur=m.id;renderMateri()};s.appendChild(b);
 });
 var p=document.getElementById("mpanel"),h="";
 if(mcur==="bk"){
  h+="<div class='ph'><div><h3>Apa itu Berpikir Komputasional?</h3><p>Berpikir komputasional adalah cara menyelesaikan masalah dengan memecahnya menjadi bagian kecil, mengenali pola, memfokuskan diri pada informasi yang penting, dan menyusun langkah yang berurutan.</p></div>"+I("book","bk","Si Robo Bolu membaca buku")+"</div><div class='pill4'>";
  PIL.forEach(function(x){h+="<div class='pil "+x[0]+"'>"+I(x[1],"")+"<b>"+x[2]+"</b><small>"+x[3]+"</small><span>"+x[4]+"</span></div>"});
  h+="</div><div class='goal'><b>Tujuan belajar</b><ul><li>Menjelaskan empat pilar berpikir komputasional dengan contoh sehari-hari.</li><li>Menyusun algoritma berurutan untuk masalah sederhana.</li><li>Memakai perulangan agar langkah yang sama tidak ditulis berkali-kali.</li><li>Membaca dan membuat flowchart sederhana.</li></ul></div>";
 }else{
  h+="<div class='ph'><div><h3>"+MC[mcur][0]+"</h3><p>"+MC[mcur][1]+"</p></div>"+I("book","bk","Si Robo Bolu membaca buku")+"</div>";
 }
 h+="<button class='btn' id='tomisi'>Praktik di Misi Bolu <span aria-hidden='true'>→</span></button>";
 p.innerHTML=h;document.getElementById("tomisi").onclick=function(){show("misi")};
}

/* ===== Kamus ===== */
var KM=[["algorithm","algoritma","Langkah berurutan untuk menyelesaikan masalah. Contoh: resep mi instan."],["sequence","urutan","Perintah dijalankan dari atas ke bawah. Contoh: pakai kaus kaki dulu, baru sepatu."],["loop / repeat","perulangan","Perintah yang sama diulang. Contoh: menyapu setiap sudut kelas, ulangi 4 kali."],["conditional / if-then","percabangan (jika-maka)","Memilih langkah berdasarkan syarat. Contoh: jika hujan, bawa payung."],["decomposition","dekomposisi","Memecah masalah besar jadi bagian kecil. Contoh: membagi tugas piket."],["pattern recognition","pengenalan pola","Menemukan kesamaan. Contoh: teh dan kopi sama-sama diseduh dengan air panas."],["abstraction","abstraksi","Mengambil yang penting, membuang detail. Contoh: denah kelas tanpa gambar meja satu per satu."],["debugging","mencari dan memperbaiki kesalahan","Contoh: Bolu menabrak tembok, kamu ubah urutan perintahnya."],["flowchart","diagram alur","Gambar langkah dengan bentuk dan panah. Belah ketupat berarti keputusan."]];
function rk(f){
 var l=document.getElementById("kl");l.innerHTML="";
 KM.filter(function(k){return (k[0]+" "+k[1]).toLowerCase().indexOf(f.toLowerCase().trim())>-1}).forEach(function(k){
  var d=el("div","kent"),t=el("div","t");t.appendChild(el("b",null,k[0]));t.appendChild(el("i",null,k[1]));d.appendChild(t);d.appendChild(el("p",null,k[2]));l.appendChild(d)});
 if(!l.children.length)l.appendChild(el("p","kempty","Istilah tidak ditemukan. Coba kata lain."));
}
var qin=document.getElementById("q");qin.oninput=function(){rk(this.value)};
["algorithm","sequence","loop","conditional","debugging","flowchart"].forEach(function(w){var c=el("button","chip",w);c.onclick=function(){qin.value=w;rk(w)};document.getElementById("chips").appendChild(c)});
rk("");

/* ===== Misi Bolu ===== */
var LV=[
{s:[0,4],d:0,g:[0,1],w:[],h:"Level 1: Bolu menghadap atas. Antar ke bintang.",q:["Bolu menjalankan perintah dari atas ke bawah satu per satu. Ini disebut…",["Perulangan","Urutan (sequence)","Keputusan"],1]},
{s:[0,4],d:0,g:[3,1],w:[],h:"Level 2: gabungkan maju dan belok.",q:["Jika urutan Maju dan Belok ditukar, hasilnya…",["Bisa berbeda","Selalu sama","Tidak berpengaruh"],0]},
{s:[0,4],d:0,g:[4,4],w:[[1,4],[2,4],[3,4]],h:"Level 3: tembok menghalangi. Cari jalan lain dan pakai perulangan.",q:["Bolu harus maju 3 kali. Cara paling singkat adalah…",["Maju ×3","Maju, Maju, Maju","Belok, Belok, Belok"],0]},
{s:[0,4],d:0,g:[4,0],w:[[0,2],[1,4],[2,3],[1,1]],h:"Level 4: perhatikan pola tangga (maju, belok kanan, maju, belok kiri). Pola yang sama berulang.",q:["Di jalur tangga kamu melihat pola yang berulang. Menyadarinya disebut…",["Debugging","Pengenalan pola","Abstraksi"],1]},
{s:[0,4],d:1,g:[0,0],w:[[0,3],[1,3],[2,3],[3,3],[1,1],[2,1],[3,1],[4,1]],h:"Level 5: pecah jalur ular ini menjadi bagian-bagian kecil (dekomposisi), lalu selesaikan satu per satu.",q:["Jalur ular dipecah jadi bagian kecil: lurus, belok, lurus, belok. Ini contoh…",["Abstraksi","Algoritma","Dekomposisi"],2]},
{s:[0,0],d:1,g:[0,4],w:[[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3]],h:"Level 6: peta ini hanya menampilkan jalan dan tujuan (abstraksi). Ikuti jalannya.",q:["Peta jalur hanya menampilkan jalan dan tujuan, tanpa detail lain. Ini contoh…",["Abstraksi","Perulangan","Debugging"],0]},
{s:[0,4],d:0,g:[4,2],w:[],pre:[{c:"M",n:2},{c:"R",n:1},{c:"M",n:4},{c:"L",n:1},{c:"M",n:2}],h:"Level 7: program sudah terisi tetapi Bolu melewati bintang. Temukan blok yang berlebih lalu hapus (debugging).",q:["Bolu tidak sampai di bintang saat program dijalankan. Langkah pertama yang tepat adalah…",["Menjalankan lagi lalu memeriksa langkah mana yang salah","Menghapus semua lalu menyerah","Menambah perintah acak"],0]},
{s:[0,4],d:0,g:[4,0],w:[[0,2],[1,2],[2,2],[3,2],[1,4]],h:"Level 8: kalau tembok ada di depan, Bolu harus memilih belok. Ini seperti keputusan jika-maka.",q:["Jika tembok di depan, belok; jika tidak, maju. Ini contoh…",["Perulangan","Keputusan (if-then)","Urutan"],1]},
{s:[0,4],d:0,g:[4,0],w:[[0,1],[1,1],[3,3],[3,2]],h:"Level 9: ada pola maju 2, belok, maju 2, belok yang berulang.",q:["Pola maju 2, belok kanan, maju 2, belok kiri muncul berkali-kali. Menyadari pola ini membantu kita…",["Menghapus tembok","Menyusun langkah lebih singkat dan teratur","Mengabaikan tujuan"],1]},
{s:[0,4],d:0,g:[4,2],w:[[1,1],[2,1],[3,1],[1,2],[2,2],[3,2],[4,3],[1,3]],h:"Level 10: tantangan akhir. Pecah jalur, kenali pola, susun langkah.",q:["Bolu memecah jalur, mengenali pola, lalu menyusun langkah. Gabungan kemampuan ini disebut…",["Mengetik cepat","Menghafal","Berpikir komputasional"],2]}
];
var cur=0,prog=[],st,running=false,got={};
var board=document.getElementById("board"),msg=document.getElementById("msg"),lv=document.getElementById("lv");
function isWall(x,y){return LV[cur].w.some(function(w){return w[0]===x&&w[1]===y})}
function draw(){
 board.innerHTML="";
 for(var y=0;y<5;y++)for(var x=0;x<5;x++){
  var c=el("div","cl"+(isWall(x,y)?" w":""));
  if(LV[cur].g[0]===x&&LV[cur].g[1]===y)c.innerHTML=I("i_bintang_misi","star","Bintang tujuan");
  if(st.x===x&&st.y===y)c.innerHTML="<div class='pc'>"+I("head","","Si Robo Bolu")+"<span class='fc d"+st.d+"'></span></div>";
  board.appendChild(c);
 }
}
function init(){st={x:LV[cur].s[0],y:LV[cur].s[1],d:LV[cur].d};document.getElementById("hint").textContent=LV[cur].h;msg.textContent="";msg.className="msg";updPts();draw();renderProg()}
function renderProg(i){
 var p=document.getElementById("prog");p.innerHTML="";
 prog.forEach(function(b,k){
  var e=el("button","blk"+(k===i?" run":""),({M:"Maju",L:"Kiri",R:"Kanan"})[b.c]+" ×"+b.n);
  e.onclick=function(){if(!running){prog.splice(k,1);renderProg()}};p.appendChild(e);
 });
 var tot=prog.reduce(function(a,b){return a+b.n},0);
 document.getElementById("count").textContent=prog.length?("Jumlah blok: "+prog.length+" (setara "+tot+" langkah). Klik sebuah blok untuk menghapusnya."):"Belum ada perintah. Tambahkan dari tombol di atas.";
}
function doneCount(){var n=0;while(n in got)n++;return n}
function tabs(){
 var open=doneCount();lv.innerHTML="";
 LV.forEach(function(_,i){
  var b=el("button","lvb"),locked=i>open,done=(i in got);
  if(locked)b.innerHTML=I("i_lock","");
  else if(done)b.innerHTML=I("i_centang","");
  b.appendChild(document.createTextNode("Level "+(i+1)));
  b.disabled=locked;
  if(locked)b.setAttribute("aria-label","Level "+(i+1)+" terkunci. Selesaikan level sebelumnya lebih dulu.");
  if(i===cur){b.classList.add("on");b.setAttribute("aria-current","true")}
  if(done)b.classList.add("done");
  b.onclick=function(){pickLevel(i)};
  lv.appendChild(b);
 });
}
function pickLevel(i){
 if(running||i>doneCount())return;
 cur=i;prog=(LV[i].pre||[]).map(function(b){return {c:b.c,n:b.n}});
 init();tabs();
}
document.querySelectorAll("[data-cmd]").forEach(function(b){b.onclick=function(){if(running)return;prog.push({c:b.dataset.cmd,n:+document.getElementById("rep").value});renderProg()}});
document.getElementById("clear").onclick=function(){if(!running){prog=[];init()}};
document.getElementById("reset").onclick=function(){if(!running)init()};
document.getElementById("go").onclick=function(){
 if(running)return;
 if(!prog.length){msg.textContent="Tambahkan perintah dulu.";msg.className="msg bad";return}
 init();running=true;var my=++gen,steps=[];
 prog.forEach(function(b,k){for(var i=0;i<b.n;i++)steps.push([b.c,k])});
 var i=0;
 (function tick(){
  if(my!==gen)return;
  if(i>=steps.length){running=false;renderProg();
   if(st.x===LV[cur].g[0]&&st.y===LV[cur].g[1]){msg.textContent="Berhasil! Bolu sampai di bintang.";msg.className="msg ok";Musik.sfx("menang");setTimeout(function(){if(my===gen)askLevel()},650)}
   else{msg.textContent="Belum sampai. Periksa urutannya, lalu coba lagi (ini namanya debugging).";msg.className="msg bad"}
   return}
  var s=steps[i++];renderProg(s[1]);
  if(s[0]==="L")st.d=(st.d+3)%4;else if(s[0]==="R")st.d=(st.d+1)%4;
  else{var dx=[0,1,0,-1][st.d],dy=[-1,0,1,0][st.d],nx=st.x+dx,ny=st.y+dy;
   if(nx<0||ny<0||nx>4||ny>4||isWall(nx,ny)){Musik.sfx("salah");draw();running=false;renderProg();msg.textContent="Bolu menabrak. Ubah urutan perintahmu.";msg.className="msg bad";return}
   st.x=nx;st.y=ny;Musik.sfx("langkah")}
  draw();setTimeout(tick,450);
 })();
};
function total(){var t=0;for(var k in got)t+=got[k];return t*10}
function updPts(){document.getElementById("pts").textContent="Skor: "+total()+" dari "+LV.length*10+" (10 poin untuk tiap soal yang benar di percobaan pertama)"}

/* ===== Soal pop-up di tengah layar ===== */
var modal=document.getElementById("modal"),dlg=document.getElementById("dlg"),lastFocus=null;
function closeModal(quiet){if(modal.hidden)return;modal.hidden=true;dlg.innerHTML="";if(!quiet&&lastFocus&&lastFocus.focus)lastFocus.focus()}
function askLevel(){
 var q=LV[cur].q,first=true,idx=cur;lastFocus=document.activeElement;
 dlg.innerHTML="";
 dlg.insertAdjacentHTML("beforeend",I("i_bintang_misi","star",""));
 var h=el("h2",null,"Bolu sampai di bintang!");h.id="mt";dlg.appendChild(h);
 dlg.appendChild(el("p","lv","Jawab soal level "+(idx+1)+" untuk melanjutkan."));
 dlg.appendChild(el("p","qt",q[0]));
 var fb=el("p","msg");fb.setAttribute("aria-live","polite");
 var act=el("div","act");
 q[1].forEach(function(o,k){
  var b=el("button","opt",o);
  b.onclick=function(){
   if(k===q[2]){
    b.classList.add("right");Musik.sfx("benar");dlg.querySelectorAll(".opt").forEach(function(x){x.disabled=true});
    if(!(idx in got))got[idx]=first?1:0;updPts();tabs();Pemain.record();
    fb.textContent=first?"Benar! +10 poin":"Benar! Kamu sudah menemukan jawabannya.";fb.className="msg ok";
    var n=el("button","btn");
    if(idx<LV.length-1){n.textContent="Lanjut ke Level "+(idx+2);n.onclick=function(){closeModal(true);pickLevel(idx+1);window.scrollTo(0,0)}}
    else{n.textContent="Semua level selesai. Lihat Skor";n.onclick=function(){closeModal(true);show("skor")}}
    act.appendChild(n);n.focus()}
   else{first=false;Musik.sfx("salah");b.disabled=true;b.classList.add("wrong");fb.textContent="Belum tepat, coba pilihan lain.";fb.className="msg bad"}
  };
  dlg.appendChild(b);
 });
 dlg.appendChild(fb);dlg.appendChild(act);
 modal.hidden=false;
 var f=dlg.querySelector(".opt");if(f)f.focus();
}
modal.addEventListener("keydown",function(e){
 if(e.key!=="Tab")return;
 var f=Array.prototype.filter.call(dlg.querySelectorAll("button"),function(b){return !b.disabled});
 if(!f.length){e.preventDefault();dlg.focus();return}
 var a=f[0],z=f[f.length-1];
 if(e.shiftKey&&(document.activeElement===a||document.activeElement===dlg)){e.preventDefault();z.focus()}
 else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
});

/* ===== Skor ===== */
function renderSkor(){
 var r=document.getElementById("rk"),done=Object.keys(got).length,sc=total();r.innerHTML="";
 r.appendChild(el("p","lab","Skor Akhir"+(Pemain.name()?" · "+Pemain.name():"")));
 var big=el("div","big");big.appendChild(el("b",null,String(sc)));big.appendChild(el("span",null,"/ "+LV.length*10));r.appendChild(big);
 var s=el("div","st");
 if(done<LV.length){s.classList.add("wait");s.textContent="Belum selesai"}
 else if(sc>=70){s.innerHTML=I("i_centang","");s.appendChild(document.createTextNode("Tuntas"))}
 else{s.classList.add("no");s.textContent="Belum tuntas"}
 r.appendChild(s);
 var m=el("p","note");
 if(done<LV.length)m.textContent="Selesaikan semua level untuk melihat status tuntas.";
 else if(sc>=70)m.textContent="Hebat! Kamu sudah memahami dasar berpikir komputasional.";
 else m.textContent="Belum tuntas (minimal 70). Baca materi lalu ulangi level.";
 r.appendChild(m);
 var t=el("table"),hd=el("thead");hd.innerHTML="<tr><th>Rincian Skor</th><th>Hasil</th><th>Poin</th></tr>";t.appendChild(hd);
 var tb=el("tbody");
 for(var i=0;i<LV.length;i++){
  var tr=el("tr"),res=!(i in got)?"Belum dikerjakan":(got[i]?"Benar di percobaan pertama":"Benar setelah mencoba lagi");
  tr.appendChild(el("td",null,"Level "+(i+1)));tr.appendChild(el("td",null,res));tr.appendChild(el("td",null,(i in got)?String(got[i]*10):"-"));tb.appendChild(tr);
 }
 var tt=el("tr","tot");tt.appendChild(el("td",null,"Total"));tt.appendChild(el("td",null,""));tt.appendChild(el("td",null,String(sc)));tb.appendChild(tt);
 t.appendChild(tb);r.appendChild(t);
 var bx=el("div","sbtn");
 var a=el("button","btn");a.textContent="↻ Main Lagi";a.onclick=function(){got={};cur=0;prog=[];Pemain.newRun();show("misi")};
 var b=el("button","btn alt","Kembali ke Beranda");b.onclick=function(){show("beranda")};
 bx.appendChild(a);bx.appendChild(b);r.appendChild(bx);
 Pemain.renderRiwayat();
}
Musik.init(document.querySelectorAll(".musik"));
document.addEventListener("click",function(e){if(menuEl.classList.contains("open")&&!menuEl.contains(e.target)&&!burger.contains(e.target))setMenu(false)});
init();tabs();show("beranda");
Pemain.init();
