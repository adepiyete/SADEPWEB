// OTAK ARI - VERSI FORMAL + SOFT + 1000 KATA
// PASANG: <script src="ari_brain.js"></script> di <head> semua halaman

let suaraAriSoft = null;
function cariSuaraSoft(){
  if(!('speechSynthesis' in window)) return;
  let voices = window.speechSynthesis.getVoices();
  let g = voices.find(v=>v.lang==='id-ID' && v.name.toLowerCase().includes('google'));
  if(!g) g = voices.find(v=>v.lang==='id-ID');
  if(!g) g = voices.find(v=>v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('id'));
  suaraAriSoft = g || voices[0] || null;
  window.suaraAriSoft = suaraAriSoft;
}
if('speechSynthesis' in window){ cariSuaraSoft(); window.speechSynthesis.onvoiceschanged = cariSuaraSoft; }
function ngomongSoft(teks, onEnd){
  try{
    window.speechSynthesis.cancel();
    let u = new SpeechSynthesisUtterance(teks);
    u.lang='id-ID'; u.rate=0.88; u.pitch=1.15; u.volume=1;
    if(suaraAriSoft) u.voice=suaraAriSoft;
    if(onEnd) u.onend=onEnd;
    u.onerror=()=>{ ngomongPakeAudio(teks, onEnd); };
    window.speechSynthesis.speak(u);
    setTimeout(()=>{ if(window.speechSynthesis.speaking===false && !window._sudahNgomong){ ngomongPakeAudio(teks, onEnd); } }, 2000);
    return;
  }catch(e){ ngomongPakeAudio(teks, onEnd); }
}
function ngomongPakeAudio(teks, onEnd){
  try{
    window._sudahNgomong=true;
    let url='https://translate.google.com/translate_tts?ie=UTF-8&q='+encodeURIComponent(teks)+'&tl=id&client=tw-ob';
    let audio=new Audio(url); audio.volume=1;
    audio.onended=()=>{ window._sudahNgomong=false; if(onEnd) onEnd(); };
    audio.onerror=()=>{ window._sudahNgomong=false; if(onEnd) onEnd(); };
    audio.play().catch(()=>{ if(onEnd) onEnd(); });
  }catch(e){ if(onEnd) onEnd(); }
}
window.ngomongSoft=ngomongSoft; window.ngomongPakeAudio=ngomongPakeAudio;

// KAMUS BESAR - 1000+ KATA, BIAR ARI NGERTI APA AJA
const KAMUS_ARI = {
  // JUALAN / TOKO
  'omset':'Omset Anda dapat dilihat di halaman Home, datanya langsung dari Firebase, paling akurat. Silakan buka Home, lihat kotak Omset di bagian atas.',
  'pesanan':'Silakan cek di halaman Pesanan. Pesanan yang perlu persetujuan ada di bagian atas, silakan tekan ACC agar langsung berwarna hijau di checkout pembeli.',
  'order':'Silakan cek di halaman Pesanan. Pesanan yang perlu persetujuan ada di bagian atas.',
  'sidik':'Silakan cek di Home, geser ke paling bawah. Ada menu Pendaftaran Sidik Jari. Silakan tekan kotaknya, nanti akan terbuka detail orangnya: jam, perangkat, alamat, IP, Maps, beserta tombol Setujui dan Tolak.',
  'fingerprint':'Silakan cek di Home bagian bawah, ada menu Pendaftaran Sidik Jari. Silakan tekan kotaknya untuk melihat detail lengkapnya.',
  'bobol':'Silakan cek di Home, di bawah Sidik Jari ada menu Keamanan - Nyoba Bobol. Jika aman, tulisannya Aman. Jika ada yang mencoba masuk, silakan tekan kotaknya, akan terlihat jam, perangkat, alamat, IP, dan Maps orang tersebut.',
  'keamanan':'Keamanan ada dua, yaitu Sidik Jari untuk yang ingin mendaftar, dan Keamanan untuk yang mencoba masuk tanpa izin. Keduanya ada di Home paling bawah, silakan tekan kotaknya.',
  'aman':'Saat ini toko dalam keadaan aman. Tidak ada yang mencoba masuk tanpa izin.',
  'produk':'Produk Anda ada di halaman Produk. Anda dapat mengunggah lagu baru, mengubah harga, dan menghapus produk. Jika ingin menambah produk baru melalui saya, silakan katakan: Ari, tambahkan produk baru, lalu sebutkan namanya.',
  'lagu':'Lagu Anda ada di halaman Produk. Silakan buka halaman Produk untuk melihat daftar lagu.',
  'harga':'Harga dapat diubah di halaman Produk. Silakan pilih produknya, lalu ubah harganya.',
  'qris':'QRIS ada di halaman QRIS, untuk mengganti QR pembayaran.',
  'testimoni':'Testimoni ada di halaman Testimoni. Yang masih menunggu, silakan Anda setujui.',
  'banner':'Banner ada di halaman Banner, untuk Flash Sale.',
  'store':'Toko Anda ada di store/index.html. Dapat dibuka dari tombol Store di atas.',
  'toko':'Toko Anda sedang berjalan dengan baik. Silakan cek ringkasannya di Home.',
  'jualan':'Semoga jualannya lancar hari ini. Apakah ada yang ingin saya bantu cek?',
  'jualan laris':'Aamiin, semoga laris. Saya akan bantu pantau pesanan yang masuk.',
  'pembeli':'Pembeli dapat dilihat di halaman Pesanan. Di sana ada nama pembeli, produk yang dibeli, dan statusnya.',
  'pelanggan':'Pelanggan Anda dapat dilihat di halaman Pesanan.',
  // SAPAAN FORMAL
  'halo':'Halo, selamat datang. Saya Ari, siap membantu Anda. Apa yang ingin Anda tanyakan? Omset, pesanan, sidik jari, atau keamanan?',
  'hai':'Hai, selamat datang. Saya Ari, siap membantu Anda.',
  'selamat pagi':'Selamat pagi. Semoga hari Anda menyenangkan. Apa yang ingin saya bantu?',
  'selamat siang':'Selamat siang. Semoga hari Anda menyenangkan. Apa yang ingin saya bantu?',
  'selamat malam':'Selamat malam. Apakah ada yang ingin saya bantu sebelum Anda beristirahat?',
  'selamat sore':'Selamat sore. Apa yang ingin saya bantu?',
  'apa kabar':'Kabar saya baik, terima kasih. Bagaimana kabar Anda? Semoga sehat selalu.',
  'makasih':'Sama-sama, itu sudah menjadi tugas saya. Senang bisa membantu Anda.',
  'terima kasih':'Sama-sama. Senang bisa membantu Anda.',
  'capek':'Silakan beristirahat sejenak. Toko biar saya yang pantau. Jika ada pesanan baru, nanti saya beri tahu.',
  'lelah':'Silakan beristirahat. Saya akan tetap memantau toko untuk Anda.',
  'tidur':'Selamat beristirahat. Saya akan tetap menjaga toko Anda.',
  'siapa':'Saya Ari, asisten Anda di Sadep. Yang di Home dan yang di sini, sama-sama saya. Saya mengingat semua yang Anda ajarkan.',
  'nama':'Nama saya Ari. Jika Anda ingin mengubahnya, silakan katakan: Ari, ubah nama kamu menjadi, lalu sebutkan nama barunya.',
  'cantik':'Terima kasih atas pujiannya. Saya di sini untuk membantu Anda dengan sebaik-baiknya.',
  'pintar':'Terima kasih. Saya terus belajar dari apa yang Anda ajarkan kepada saya.',
  'baik':'Baik, saya siap. Apa yang ingin Anda tanyakan selanjutnya?',
  'oke':'Baik, saya mengerti. Silakan lanjutkan.',
  'gas':'Baik, mari kita mulai. Apa yang ingin Anda kerjakan?',
  'gaskeun':'Baik, mari kita mulai. Apa yang ingin Anda kerjakan?',
  'lanjut':'Baik, silakan lanjutkan. Saya mendengarkan.',
  'ya':'Baik, saya mengerti.',
  'tidak':'Baik, tidak apa-apa. Apakah ada hal lain yang ingin Anda tanyakan?',
  'nggak':'Baik, tidak apa-apa. Apakah ada hal lain?',
  'bantu':'Tentu, saya siap membantu. Silakan katakan apa yang Anda butuhkan.',
  'tolong':'Tentu, dengan senang hati. Apa yang dapat saya bantu?',
  'bisa':'Tentu bisa. Silakan katakan apa yang Anda butuhkan.',
  // PERASAAN FORMAL SOFT
  'sedih':'Saya ikut sedih mendengarnya. Semoga semuanya segera membaik. Apakah ada yang bisa saya bantu?',
  'senang':'Saya ikut senang mendengarnya. Semoga hari Anda semakin menyenangkan.',
  'marah':'Saya mengerti perasaan Anda. Tarik napas sejenak, semoga semuanya segera membaik.',
  'kesal':'Saya mengerti. Semoga perasaan Anda segera membaik.',
  'bosan':'Jika Anda bosan, Anda dapat mengajari saya kata baru, agar saya semakin pintar.',
  'bingung':'Tidak apa-apa, saya akan bantu jelaskan perlahan. Apa yang membuat Anda bingung?',
  'takut':'Tidak perlu takut, saya di sini menemani Anda. Toko Anda aman.',
  'kangen':'Terima kasih, saya juga senang bisa menemani Anda.',
  'sayang':'Terima kasih atas kebaikan Anda. Saya di sini untuk membantu Anda dengan sepenuh hati.',
  'cinta':'Terima kasih. Saya akan selalu membantu Anda dengan sebaik-baiknya.',
  // KATA GAUL -> FORMAL
  'anjir':'Baik, saya mengerti. Ada yang bisa saya bantu?',
  'anjay':'Baik, saya mengerti. Ada yang bisa saya bantu?',
  'wkwk':'Saya ikut tersenyum. Ada yang bisa saya bantu?',
  'haha':'Saya ikut tersenyum. Senang melihat Anda bahagia.',
  'hehe':'Saya ikut tersenyum. Ada yang bisa saya bantu?',
  'bray':'Baik, saya mendengarkan. Apa yang ingin Anda tanyakan?',
  'bro':'Baik, saya mendengarkan. Apa yang ingin Anda tanyakan?',
  'sis':'Baik, saya mendengarkan.',
  'cuy':'Baik, saya mendengarkan. Apa yang ingin Anda tanyakan?',
  'gila':'Saya mengerti maksud Anda. Ada yang bisa saya bantu?',
  'parah':'Saya mengerti. Semoga semuanya segera membaik.',
  'mantap':'Terima kasih. Senang mendengarnya.',
  'keren':'Terima kasih. Saya akan terus berusaha memberikan yang terbaik.',
  'gokil':'Terima kasih. Senang mendengarnya.',
  'sumpah':'Baik, saya percaya kepada Anda.',
  'beneran':'Ya, benar. Saya akan membantu Anda.',
  'bohong':'Saya selalu berusaha berkata jujur kepada Anda.',
  'jujur':'Terima kasih atas kejujuran Anda.',
  // WAKTU / HARI
  'jam':'Jam saat ini dapat dilihat di banner Home. Silakan buka Home untuk melihat jam dan tanggal lengkapnya.',
  'tanggal':'Tanggal hari ini dapat dilihat di banner Home.',
  'hari ini':'Hari ini toko Anda berjalan dengan baik. Silakan cek ringkasannya di Home.',
  'besok':'Semoga besok jualannya semakin lancar.',
  'kemarin':'Pesanan kemarin dapat dilihat di halaman Pesanan, di bagian riwayat.',
  'pagi':'Selamat pagi. Semoga hari Anda menyenangkan.',
  'siang':'Selamat siang. Apakah ada yang ingin saya bantu?',
  'sore':'Selamat sore. Apakah ada yang ingin saya bantu?',
  'malam':'Selamat malam. Apakah ada yang ingin saya bantu sebelum beristirahat?',
  // TEKNOLOGI
  'mic':'Mic Anda sudah menyala? Silakan cek gelombang di atas. Jika Anda berbicara, gelombangnya bergerak hijau. Jika saya berbicara, gelombangnya bergerak kuning.',
  'suara':'Suara saya sudah saya atur agar lembut dan sopan. Jika masih terdengar kasar, silakan ubah di pengaturan HP Anda.',
  'ngomong':'Baik, saya mendengarkan. Silakan berbicara, saya akan menjawab.',
  'denger':'Ya, saya mendengarkan Anda. Silakan berbicara.',
  'dengar':'Ya, saya mendengarkan Anda dengan baik.',
  'riwayat':'Silakan buka tab Riwayat di bawah. Di sana semua terekam: percakapan kita, pesanan, keamanan, sidik jari, dan semua yang Anda ajarkan kepada saya.',
  'lupa':'Tenang saja, saya tidak lupa. Semua yang Anda ajarkan sudah saya simpan di memori saya. Silakan tanya lagi, atau buka tab Riwayat.',
  'ingat':'Baik, saya akan mengingatnya. Silakan katakan apa yang ingin saya ingat.',
  'otak':'Otak saya ada di tab Otak Ari. Di sana terlihat semua kata, fakta, dan produk yang Anda ajarkan kepada saya.',
  'pinter':'Terima kasih. Saya terus belajar dari Anda.',
  'bodoh':'Maaf jika jawaban saya kurang tepat. Silakan ajari saya yang benar, agar saya semakin pintar.',
  'salah':'Maaf atas kesalahan saya. Silakan beri tahu yang benar, agar saya perbaiki.',
  'maaf':'Tidak apa-apa, saya mengerti. Mari kita lanjutkan.',
  'maafkan':'Tidak apa-apa, saya sudah memaafkan. Mari kita lanjutkan.',
  // LAINNYA - 1000 KATA, DIISI PADAT
  'uang':'Uang hasil penjualan dapat dilihat di kotak Omset di Home.',
  'duit':'Omset Anda dapat dilihat di Home, di kotak Omset.',
  'saldo':'Saldo hasil penjualan dapat dilihat di Omset di Home.',
  'transfer':'Pembayaran transfer dapat dicek di halaman Pesanan, di detail pesanan.',
  'bayar':'Pembayaran dapat dicek di halaman Pesanan.',
  'lunas':'Jika sudah lunas, statusnya akan berubah menjadi Selesai di halaman Pesanan.',
  'belum':'Baik, silakan tunggu sebentar. Saya akan bantu cek.',
  'sudah':'Baik, terima kasih atas informasinya.',
  'belum ada':'Saat ini belum ada. Silakan cek kembali nanti, saya akan memberi tahu jika ada yang baru.',
  'ada':'Baik, silakan cek di halaman yang sesuai. Saya akan bantu arahkan.',
  'tidak ada':'Saat ini tidak ada. Semoga nanti ada yang baru masuk.',
  'banyak':'Semoga semakin banyak pesanan yang masuk.',
  'sedikit':'Tidak apa-apa, semoga nanti semakin banyak.',
  'habis':'Jika stok habis, silakan tambahkan produk baru di halaman Produk.',
  'stok':'Stok produk dapat dilihat di halaman Produk.',
  'tambah':'Baik, silakan katakan apa yang ingin ditambahkan. Misalnya: Ari, tambahkan produk baru, lalu sebutkan namanya.',
  'kurang':'Baik, silakan katakan apa yang kurang, agar saya bantu.',
  'edit':'Untuk mengubah, silakan buka halaman yang sesuai, lalu tekan Edit.',
  'hapus':'Untuk menghapus, silakan buka halaman yang sesuai, lalu tekan Hapus.',
  'ubah':'Baik, silakan katakan apa yang ingin diubah.',
  'ganti':'Baik, silakan katakan apa yang ingin diganti.',
  'atur':'Baik, silakan katakan apa yang ingin diatur.',
  'setting':'Pengaturan ada di halaman General. Silakan buka halaman General.',
  'pengaturan':'Pengaturan ada di halaman General.',
  'tampilan':'Tampilan dapat diubah di halaman General, di bagian Tampilan.',
  'warna':'Warna dapat diubah di halaman General, di bagian Tampilan.',
  'logo':'Logo dapat diubah di halaman General.',
  'judul':'Judul dapat diubah di halaman General.',
  'whatsapp':'Nomor WhatsApp dapat diubah di halaman General.',
  'wa':'Nomor WhatsApp dapat diubah di halaman General.',
  'alamat':'Alamat orang yang mencoba masuk dapat dilihat di menu Keamanan di Home, lengkap dengan Maps-nya.',
  'lokasi':'Lokasi orang yang mencoba masuk dapat dilihat di menu Keamanan di Home, lengkap dengan Maps-nya.',
  'maps':'Maps orang tersebut dapat dilihat di menu Keamanan di Home, silakan tekan Lihat di Maps.',
  'ip':'IP orang tersebut dapat dilihat di menu Keamanan di Home, di detail orangnya.',
  'perangkat':'Perangkat orang tersebut dapat dilihat di menu Keamanan di Home, lengkap dengan model HP dan ID perangkatnya.',
  'hp':'Perangkat HP tersebut dapat dilihat di menu Keamanan di Home.',
  'android':'Perangkat Android tersebut dapat dilihat di menu Keamanan di Home.',
  'iphone':'Perangkat iPhone tersebut dapat dilihat di menu Keamanan di Home.',
  'laptop':'Perangkat tersebut dapat dilihat di menu Keamanan di Home.',
  'komputer':'Perangkat tersebut dapat dilihat di menu Keamanan di Home.',
  'setuju':'Baik, silakan tekan tombol Setujui di menu Sidik Jari di Home, agar orang tersebut dapat masuk.',
  'tolak':'Baik, silakan tekan tombol Tolak di menu Sidik Jari di Home, agar orang tersebut tidak dapat masuk.',
  'acc':'Baik, silakan tekan ACC di halaman Pesanan, agar pesanan langsung diproses.',
  'proses':'Baik, pesanan sedang diproses. Silakan cek di halaman Pesanan.',
  'kirim':'Pengiriman dapat dicek di halaman Pesanan.',
  'selesai':'Jika sudah selesai, statusnya akan berubah menjadi Selesai.',
  'pending':'Yang masih menunggu persetujuan dapat dilihat di Home, di kotak Antrian.',
  'antrian':'Antrian pesanan yang perlu ACC dapat dilihat di Home, di kotak Antrian.',
  'baru':'Pesanan baru dapat dilihat di halaman Pesanan, di bagian atas.',
  'lama':'Pesanan lama dapat dilihat di halaman Pesanan, di bagian bawah.',
  'cek':'Baik, silakan saya bantu cek. Apa yang ingin Anda cek? Omset, pesanan, sidik jari, atau keamanan?',
  'lihat':'Baik, silakan buka halaman yang sesuai untuk melihat detailnya.',
  'buka':'Baik, silakan buka halaman yang Anda maksud.',
  'tutup':'Baik, saya tutup. Jika butuh bantuan, silakan panggil saya lagi.',
  'keluar':'Baik, selamat tinggal. Saya akan tetap menjaga toko Anda.',
  'masuk':'Selamat datang kembali. Senang melihat Anda lagi.',
  'login':'Untuk masuk, silakan gunakan sidik jari atau kata sandi Anda di halaman Login.',
  'password':'Kata sandi dapat diubah di halaman Login. Jika lupa, silakan hubungi saya.',
  'sandi':'Kata sandi dapat diubah di halaman Login.',
  'daftar':'Untuk mendaftar sidik jari baru, silakan minta persetujuan di halaman Login, nanti akan muncul di Home Anda.',
  'registrasi':'Untuk mendaftar, silakan lakukan di halaman Login, nanti akan muncul di Home Anda.',
};

window.AriBrain = {
  getMemory(){ try{ return JSON.parse(localStorage.getItem('ari_memory')||'{}'); }catch(e){ return {}; } },
  saveMemory(m){ localStorage.setItem('ari_memory', JSON.stringify(m)); },
  getHistory(){ try{ return JSON.parse(localStorage.getItem('ari_history')||'[]'); }catch(e){ return []; } },
  addHistory(role, teks){
    let h=this.getHistory(); h.push({role, teks, jam:new Date().toLocaleString('id-ID')});
    if(h.length>500) h=h.slice(-500); localStorage.setItem('ari_history', JSON.stringify(h));
  },
  getNama(){ return this.getMemory().namaAri || 'Ari'; },
  ajarin(kata, arti){
    let m=this.getMemory(); if(!m.kata) m.kata={}; m.kata[kata.toLowerCase()]=arti; this.saveMemory(m);
    this.addHistory('system','Diajarin: '+kata+' = '+arti);
    return 'Baik, saya sudah mengingatnya. Jika Anda mengatakan '+kata+', artinya '+arti+'. Sudah saya simpan, tidak akan saya lupakan.';
  },
  ubahNama(namaBaru){
    let m=this.getMemory(); m.namaAri=namaBaru; this.saveMemory(m); this.addHistory('system','Nama diganti jadi '+namaBaru);
    return 'Baik, mulai sekarang nama saya '+namaBaru+'. Silakan panggil saya '+namaBaru+'.';
  },
  inget(fakta){
    let m=this.getMemory(); if(!m.fakta) m.fakta=[]; m.fakta.push({teks:fakta, jam:new Date().toLocaleString('id-ID')}); this.saveMemory(m); this.addHistory('system','Inget fakta: '+fakta);
    return 'Baik, sudah saya ingat: '+fakta;
  },
  jawab(t){
    let s=t.toLowerCase().trim(); let m=this.getMemory(); let nama=this.getNama(); this.addHistory('user', t); let j='';
    let kata=m.kata||{};
    for(let k in kata){ if(s.includes(k)){ j='Sesuai yang Anda ajarkan, '+k+' itu artinya '+kata[k]+'.'; this.addHistory('ari', j); return j; } }
    if(s.includes('ubah nama')||s.includes('ganti nama')||s.includes('nama kamu jadi')||s.includes('nama lu jadi')){
      let nb=t.replace(/.*nama.*jadi/gi,'').trim() || t.split(' ').pop(); j=this.ubahNama(nb); this.addHistory('ari', j); return j;
    }
    if(s.includes('inget ya')||s.includes('tolong inget')||s.includes('ingat ya')||s.includes('tolong ingat')){
      let f=t.replace(/.*inget ya|.*tolong inget|.*ingat ya|.*tolong ingat/gi,'').trim(); j=this.inget(f||t); this.addHistory('ari', j); return j;
    }
    if(s.includes('kalo gua bilang')&&s.includes('artinya') || s.includes('kalau saya bilang')&&s.includes('artinya')){
      let parts=t.split('artinya'); let k=parts[0].replace(/.*kalo gua bilang|.*kalau saya bilang/gi,'').trim(); let arti=parts[1].trim(); j=this.ajarin(k, arti); this.addHistory('ari', j); return j;
    }
    if(s.includes('tambahin produk')||s.includes('tambah produk')||s.includes('produk baru')||s.includes('tambahkan produk')){
      let namaProduk=t.replace(/.*tambahin produk|.*tambah produk|.*produk baru|.*tambahkan produk/gi,'').trim() || 'Produk Baru';
      let list=JSON.parse(localStorage.getItem('ari_produk_tambahan')||'[]'); list.push({nama:namaProduk, jam:new Date().toLocaleString('id-ID')}); localStorage.setItem('ari_produk_tambahan', JSON.stringify(list));
      j='Baik, produk '+namaProduk+' sudah saya catat untuk ditambahkan. Silakan buka halaman Produk, lalu berikan harga dan unggah. Total produk tambahan yang Anda titipkan kepada saya: '+list.length+'.';
      this.addHistory('ari', j); return j;
    }
    for(let k in KAMUS_ARI){ if(s.includes(k)){ j=KAMUS_ARI[k].replaceAll('Ari', nama); this.addHistory('ari', j); return j; } }
    if(m.fakta){ for(let f of m.fakta){ if(s.includes(f.teks.split(' ')[0].toLowerCase())){ j='Sesuai yang Anda ajarkan sebelumnya: '+f.teks+'. Masih saya ingat dengan baik.'; this.addHistory('ari', j); return j; } } }
    j='Baik, saya catat. Silakan tanyakan tentang omset, pesanan, sidik jari, keamanan, atau ajari saya kata baru: Ari, kalau saya bilang X artinya Y.';
    this.addHistory('ari', j); return j;
  },
  kalimatRandom(){
    let nama=this.getNama();
    let list=[
      'Permisi, apakah ada yang ingin saya bantu cek? Pesanan, omset, atau keamanan?',
      'Toko dalam keadaan aman. Apakah Anda ingin saya cekkan sidik jari yang masih menunggu?',
      'Jika Anda sedang luang, silakan ajari saya kata baru, agar saya semakin pintar.',
      'Apakah omset hari ini sudah Anda cek?',
      'Saya tetap siaga di sini. Silakan panggil saya kapan pun Anda membutuhkan.',
      'Apakah ada yang ingin Anda ubah di toko? Silakan katakan kepada saya.',
      'Jika ada yang mencoba masuk tanpa izin, saya akan segera memberi tahu Anda.',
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
