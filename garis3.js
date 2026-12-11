const SADEP_GARIS3_DEFAULT = [
  { id: 'home', label: 'Home', icon: 'home', link: 'index.html', panah: '→' },
  { id: 'products', label: 'Semua Produk', icon: 'inventory_2', link: 'products.html', badge: '100+ LAGU' },
  { id: 'update', label: 'Update', icon: 'campaign', link: 'update.html', panah: '●' },
  { id: 'about', label: 'Tentang Sadep Xrisya', icon: 'info', link: 'about.html', panah: '→' },
  { id: 'faq', label: 'Bantuan', icon: 'help', link: 'faq.html', panah: '→' },
  { id: 'order', label: 'Order - Keranjang', icon: 'shopping_cart', link: 'checkout.html', panah: '→' },
  { id: 'checkout', label: 'Checkout - Bayar', icon: 'shopping_cart_checkout', link: 'checkout.html', panah: '→' },
  { id: 'pesanan', label: 'Pesanan Saya - Riwayat', icon: 'receipt_long', link: 'order.html', panah: '→' },
  { id: 'download', label: 'Download Aplikasi', icon: 'file_download', link: 'download.html', panah: '→' },
  { id: 'chat', label: 'Chat Admin', icon: 'chat', link: 'https://wa.me/6283195660663', panah: 'ONLINE', wa: true }
];

// 2 tombol bawah garis 3 - SAMA DI SEMUA HALAMAN, NETRAL, GAK NYALA
const SADEP_GARIS3_BOTTOM = [
  { id: 'chat_admin', label: 'CHAT ADMIN', icon: 'chat', link: 'https://wa.me/6283195660663', wa: true },
  { id: 'bantuan', label: 'BANTUAN', icon: 'help', link: 'faq.html' }
];

function getSadepGaris3() {
  try {
    let g = JSON.parse(localStorage.getItem('sadepGeneral') || '{}');
    if (g.garis3 && g.garis3.items && g.garis3.items.length > 0) return g.garis3;
    if (g.garisTiga && g.garisTiga.items && g.garisTiga.items.length > 0) return g.garisTiga;
  } catch (e) {}
  return { items: SADEP_GARIS3_DEFAULT, bottom: SADEP_GARIS3_BOTTOM };
}

function getSadepWa() {
  try {
    let g = JSON.parse(localStorage.getItem('sadepGeneral') || '{}');
    if (g.wa) return g.wa.replace(/[^0-9]/g, '');
  } catch (e) {}
  return '6283195660663';
}

function renderSadepGaris3(activeId) {
  let wrap = document.getElementById('mobile-menu');
  if (!wrap) return;
  let data = getSadepGaris3();
  let waNum = getSadepWa();
  let waLink = 'https://wa.me/' + waNum + '?text=Halo%20admin%20SadepXS%20mau%20nanya%20dong';
  let html = '<div style="border-top:1px solid rgba(255,255,255,0.12); margin-top:12px; padding-top:12px; display:grid; gap:8px;">';
  data.items.forEach(item => {
    let link = item.wa ? waLink : item.link;
    let isActive = item.id === activeId ? ' active' : '';
    let kanan = '';
    if (item.badge) kanan = '<span style="margin-left:auto; font-size:11px; background:#4ade80; color:#000; padding:2px 6px; border-radius:999px; font-size:10px;">' + item.badge + '</span>';
    else if (item.panah) {
      if (item.panah === 'ONLINE') kanan = '<span style="margin-left:auto; font-size:11px; color:#4ade80;">ONLINE</span>';
      else kanan = '<span style="margin-left:auto; font-size:11px; color:#888;">' + item.panah + '</span>';
      if (isActive) kanan = '<span style="margin-left:auto; font-size:11px;">●</span>';
    }
    let target = item.wa ? ' target="_blank"' : '';
    let cls = item.wa ? 'menu-item link-wa-admin' : 'menu-item';
    html += '<a href="' + link + '" class="' + cls + isActive + '"' + target + '><span class="material-icons" style="font-size:20px">' + item.icon + '</span> ' + item.label + ' ' + kanan + '</a>';
  });
  let bottom = data.bottom || SADEP_GARIS3_BOTTOM;
  html += '<div style="display:flex;gap:8px;margin-top:4px">';
  bottom.forEach(b => {
    let link = b.wa ? waLink : b.link;
    let target = b.wa ? ' target="_blank"' : '';
    let cls = b.wa ? 'link-wa-admin' : '';
    html += '<a href="' + link + '" class="' + cls + '" ' + target + ' style="flex:1; display:flex; align-items:center; justify-content:center; gap:6px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); color:#fff; padding:11px; border-radius:12px; text-decoration:none; font-family:Fredoka; font-size:12px;"><span class="material-icons" style="font-size:16px">' + b.icon + '</span> ' + b.label + '</a>';
  });
  html += '</div></div>';
  wrap.innerHTML = html;
  document.querySelectorAll('.link-wa-admin').forEach(a => { a.href = waLink; });
  try {
    let riwayat = JSON.parse(localStorage.getItem('sadepRiwayat') || '[]');
    let aktif = riwayat.filter(r => r.expireAt > Date.now() && r.verifiedAcc === true);
    let dot = document.getElementById('dotMenuCheckout');
    if (dot) dot.style.display = aktif.length > 0 ? 'block' : 'none';
  } catch (e) {}
}

function toggleMenu() {
  let menu = document.getElementById('mobile-menu');
  if (!menu) return;
  let icon = document.querySelector('[id^="iconMenu"]');
  let isOpen = menu.classList.contains('show');
  if (isOpen) { menu.classList.remove('show'); if (icon) icon.innerText = 'menu'; }
  else { menu.classList.add('show'); if (icon) icon.innerText = 'close'; }
}

document.addEventListener('click', function (e) {
  let menu = document.getElementById('mobile-menu');
  if (menu && menu.classList.contains('show') && !e.target.closest('[id^="btnMenu"]') && !e.target.closest('#mobile-menu')) {
    menu.classList.remove('show');
    let icon = document.querySelector('[id^="iconMenu"]');
    if (icon) icon.innerText = 'menu';
  }
});

document.addEventListener('DOMContentLoaded', function () {
  renderSadepGaris3(window.SADEP_PAGE || '');
});