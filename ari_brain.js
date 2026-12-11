// OTAK ARI - DIPAKE DI SEMUA HALAMAN ADMIN
// CARA PASANG: Tempel <script src="ari_brain.js"></script> di <head> semua halaman

// ===== SUARA ARI - SOFT GOOGLE =====
let suaraAriSoft = null;
function cariSuaraSoft(){
  if(!('speechSynthesis' in window)) return;
  let voices = window.speechSynthesis.getVoices();
  // 1. CARI GOOGLE BAHASA INDONESIA DULU, INI YANG PALING SOFT
  let g = voices.find(v=>v.lang==='id-ID' && v.name.toLowerCase().includes('google'));
  // 2. KALO GAK ADA, CARI YANG ID-ID APA AJA
  if(!g) g = voices.find(v=>v.lang==='id-ID');
  // 3. KALO GAK ADA JUGA, CARI YANG FEMALE / NATURAL
  if(!g) g = voices.find(v=>v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('natural'));
  suaraAriSoft = g || voices[0] || null;
  window.suaraAriSoft = suaraAriSoft;
}
if('speechSynthesis' in window){
  cariSuaraSoft();
  window.speechSynthesis.onvoiceschanged = cariSuaraSoft;
}
function ngomongSoft(teks, onEnd){
  try{
    window.speechSynthesis.cancel();
    let u = new SpeechSynthesisUtterance(teks);
    u.lang = 'id-ID';
    u.rate = 0.92;
    u.pitch = 1.05;
    u.volume = 1;
    if(suaraAriSoft) u.voice = suaraAriSoft;
    if(onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  }catch(e){ if(onEnd) setTimeout(onEnd, 1500); }
}

window.AriBrain = {
  getMemory(){ try{ return JSON.parse(localStorage.getItem('ari_memory')||'{}'); }catch(e){ return {}; } },
  saveMemory(m){ localStorage.setItem('ari_memory', JSON.stringify(m)); },
  getHistory(){ try{ return JSON.parse(localStorage.getItem('ari_history')||'[]'); }catch(e){ return []; } },
  addHistory(role, teks){
    let h = this.getHistory();
    h.push({role, teks, jam: new Date().toLocaleString('id-ID')});
    if(h.length>500) h=h.slice(-500);
    localStorage.setItem('ari_history', JSON.stringify(h));
  },
  getNama(){ return this.getMemory().namaAri || 'Ari'; },
  getKata(){ return this.getMemory().kata || {}; },
  ajarin(kata, arti){
    let m=this.getMemory(); if(!m.kata) m.kata={};
    m.kata[kata.toLowerCase()] = arti;
    this.saveMemory(m);
    this.addHistory('system','Diajarin: '+kata+' = '+arti);
    return 'Oke Bos, gua inget. Kalo lu bilang '+kata+', artinya '+arti+'. Udah gua simpen, gak bakal lupa.';
  },
  ubahNama(namaBaru){
    let m=this.getMemory(); m.namaAri=namaBaru; this.saveMemory(m);
    this.addHistory('system','Nama diganti jadi '+namaBaru);
    return 'Oke Bos, mulai sekarang nama gua '+namaBaru+'. Panggil gua '+namaBaru+' aja.';
  },
  inget(fakta){
    let m=this.getMemory(); if(!m.fakta) m.fakta=[];
    m.fakta.push({teks:fakta, jam:new Date().toLocaleString('id-ID')});
    this.saveMemory(m);
    this.addHistory('system','Inget fakta: '+fakta);
    return 'Siap Bos, udah gua inget: '+fakta;
  },
  jawab(t){
    let s=t.toLowerCase().trim();
    let m=this.getMemory();
    let nama=this.getNama();
    this.addHistory('user', t);
    let j='';
    let kata=m.kata||{};
    for(let k in kata){
      if(s.includes(k)){ j='Menurut yang lu ajarin, '+k+' itu artinya '+kata[k]+'.'; this.addHistory('ari', j); return j; }
    }
    if(s.includes('ubah nama')||s.includes('ganti nama')||s.includes('nama lu jadi')){
      let nb=t.replace(/.*nama.*jadi/gi,'').trim() || t.split(' ').pop();
      j=this.ubahNama(nb); this.addHistory('ari', j); return j;
    }
    if(s.includes('inget ya')||s.includes('tolong inget')||s.includes('ingat ya')){
      let f=t.replace(/.*inget ya|.*tolong inget|.*ingat ya/gi,'').trim();
      j=this.inget(f||t); this.addHistory('ari', j); return j;
    }
    if(s.includes('kalo gua bilang')&&s.includes('artinya')){
      let parts=t.split('artinya');
      let k=parts[0].replace(/.*kalo gua bilang/gi,'').trim();
      let arti=parts[1].trim();
      j=this.ajarin(k, arti); this.addHistory('ari', j); return j;
    }
    if(s.includes('tambahin produk')||s.includes('tambah produk')||s.includes('produk baru')){
      let namaProduk=t.replace(/.*tambahin produk|.*tambah produk|.*produk baru/gi,'').trim() || 'Produk Baru';
      let list=JSON.parse(localStorage.getItem('ari_produk_tambahan')||'[]');
      list.push({nama:namaProduk, jam:new Date().toLocaleString('id-ID')});
      localStorage.setItem('ari_produk_tambahan', JSON.stringify(list));
      j='Oke Bos, produk '+namaProduk+' udah gua catet buat ditambahin. Cek di halaman Produk, tinggal lu kasih harga + upload. Total produk tambahan yang lu titipin ke gua: '+list.length+'.';
      this.addHistory('ari', j); return j;
    }
    let otak={
      'omset':'Omset lu cek di Home ya Bos, datanya langsung dari Firebase, paling akurat. Buka Home, liat kotak OMSET di atas.',
      'pesanan':'Cek di halaman Pesanan Bos, yang perlu ACC ada di atas, tinggal pencet ACC biar langsung ijo di checkout pembeli.',
      'sidik':'Cek di Home, scroll ke paling bawah Bos, ada menu PENDAFTARAN SIDIK JARI. Pencet kotaknya, baru kebuka detail orangnya: jam, perangkat, alamat, IP, Maps, plus tombol SETUJUI / TOLAK.',
      'bobol':'Cek di Home, di bawah Sidik Jari ada menu KEAMANAN - NYOBA BOBOL. Kalo aman, tulisannya AMAN. Kalo ada yang nyoba bobol, pencet kotaknya, langsung keliatan jam, perangkat, alamat, IP, Maps orangnya.',
      'keamanan':'Keamanan ada 2 Bos: Sidik Jari buat yang mau daftar, sama Keamanan buat yang nyoba bobol. Dua-duanya di Home paling bawah, tinggal pencet kotaknya.',
      'produk':'Produk lu di halaman Produk Bos, bisa upload lagu baru, edit harga, hapus produk. Kalo mau nambah produk baru lewat gua, bilang aja: Ari, tambahin produk baru, terus sebutin namanya.',
      'qris':'QRIS ada di halaman QRIS Bos, buat ganti QR pembayaran.',
      'testimoni':'Testimoni ada di halaman Testimoni Bos, yang pending tinggal lu ACC.',
      'banner':'Banner ada di halaman Banner Bos, buat flash sale.',
      'store':'Store lu di store/index.html Bos, bisa dibuka dari tombol STORE di atas.',
      'halo':'Halo Bos, aku '+nama+', siap bantu. Mau tanya omset, pesanan, sidik jari, atau keamanan?',
      'capek':'Istirahat dulu Bos, toko biar gua yang pantau. Kalo ada pesanan baru, nanti gua kasih tau.',
      'makasih':'Sama-sama Bos, itu tugas gua.',
      'siapa':'Aku '+nama+', asisten Bos Sadep. Yang di Home sama yang di sini, sama-sama aku. Aku inget semua yang lu ajarin.',
      'riwayat':'Buka Riwayat di bawah Bos, di situ semua ke-rekam: chat kita, pesanan, keamanan, sidik jari, semua yang lu ajarin ke gua.',
      'lupa':'Tenang Bos, gua gak lupa. Semua yang lu ajarin udah gua simpen di otak gua. Coba tanya lagi, atau buka Riwayat.',
      'suara':'Suara gua udah gua seting soft Bos, dari Google Bahasa Indonesia, pelan, lembut. Kalo masih kasar, coba ganti di setting HP lu.',
      'mic':'Mic lu udah nyala? Cek gelombang di atas Bos, kalo lu ngomong gelombangnya goyang ijo, kalo aku ngomong gelombangnya goyang kuning.',
    };
    for(let k in otak){ if(s.includes(k)){ j=otak[k]; this.addHistory('ari', j); return j; } }
    if(m.fakta){
      for(let f of m.fakta){ if(s.includes(f.teks.split(' ')[0].toLowerCase())){ j='Yang lu ajarin dulu: '+f.teks+'. Masih gua inget Bos.'; this.addHistory('ari', j); return j; } }
    }
    j='Siap Bos, gua catet. Coba tanya omset, pesanan, sidik jari, keamanan, atau ajarin gua kata baru: Ari, kalo gua bilang X artinya Y.';
    this.addHistory('ari', j); return j;
  },
  kalimatRandom(){
    let nama=this.getNama();
    let list=[
      'Bos, mau cek pesanan? Siapa tau ada yang baru masuk.',
      'Bos, toko lagi aman. Mau gua cekin sidik jari yang pending?',
      'Bos, kalo lu bosen, ajarin gua kata baru, biar gua makin pinter.',
      'Bos, omset hari ini udah lu cek belum?',
      'Bos, masih di sini? Gua standby terus kok.',
      'Bos, ada yang mau lu ubah di toko? Bilang aja ke gua.',
      'Bos, kalo ada yang nyoba bobol, nanti gua langsung kasih tau.',
    ];
    return list[Math.floor(Math.random()*list.length)].replace('Ari', nama);
  }
};
window.ariNgomongGlobal=function(teks){
  if(window.setMicUI) window.setMicUI('ari');
  ngomongSoft(teks, ()=>{ if(window.setMicUI) window.setMicUI('siaga'); });
};
let timerDiemAri=null;
function resetTimerDiemAri(){
  clearTimeout(timerDiemAri);
  timerDiemAri=setTimeout(()=>{
    if(document.hidden) return;
    let t=window.AriBrain.kalimatRandom();
    window.ariNgomongGlobal(t);
    if(window.tambahChat) window.tambahChat(t,'ari');
  }, 35000);
}
['click','keydown','mousemove','touchstart'].forEach(ev=>{ document.addEventListener(ev, resetTimerDiemAri); });
resetTimerDiemAri();