function getBadgeKategoriCatatan(kat) {
  const k = String(kat || '').toLowerCase();
  if (k.includes('hidup') || k.includes('pribadi')) {
    return 'bg-[#8A5E35] text-[#FCEEE2]';
  } else if (k.includes('finansial') || k.includes('uang') || k.includes('ekonomi')) {
    return 'bg-[#7A3F2F] text-[#FCEEEA]';
  } else if (k.includes('bisnis') || k.includes('teknologi')) {
    return 'bg-[#2A5E3A] text-[#E5F5EA]';
  } else {
    return 'bg-[#29575C] text-[#E2F5F7]';
  }
}

function formatTanggalRapi(raw) {
  if (!raw) return "";
  const s = String(raw).trim();
  if (!s.includes("GMT") && s.length <= 15) return s;

  try {
    const d = new Date(s);
    if (!isNaN(d.getTime())) {
      const bln = ["Jan", "Feb", "Mar", "Agu", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
      return `${String(d.getDate()).padStart(2, '0')} ${bln[d.getMonth()]} ${d.getFullYear()}`;
    }
  } catch (e) {}

  return s.split("00:00:00")[0].trim();
}

let dataCatatanBlog = [];

async function sinkronkanBlogSupabase() {
  if (!window.supabaseClient) {
    return;
  }

  try {
    const { data, error } = await window.supabaseClient
      .from('catatan')
      .select('*');

    if (error) throw error;

    const items = data || [];
    if (items && items.length > 0) {
      dataCatatanBlog = items;
      localStorage.setItem('cache_blog_ilal_v3', JSON.stringify(items));
      renderBlogCards(dataCatatanBlog);
    }
  } catch (err) {
  }
}

let kategoriCatatanAktif = 'semua';
let catatanTampilkanSemua = false;

function renderCatatan() {
  const container = document.getElementById('sec-blog');
  if (!container) return;

  container.innerHTML = `
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#1F1F1F] pb-6">
      <div>
        <span class="px-4 py-1.5 rounded-full bg-[#D4A373] text-[#050505] text-xs font-mono font-black tracking-wider uppercase shadow-sm">Artikel & Catatan</span>
        <h2 class="text-3xl sm:text-4xl font-normal font-serif text-[#1A1A1A] dark:text-[#F5E6D3] mt-2">Pikiran, Gagasan, & <span class="text-[#D4A373]">Esai</span></h2>
        <p class="text-xs sm:text-sm text-[#666666] dark:text-[#8A8A8A] font-sans mt-1">Tulisan lepas, catatan harian, dan esai refleksi dari kehidupan di Jepang.</p>
      </div>
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <input type="text" id="blog-search" oninput="cariBlog()" placeholder="Cari judul atau topik..." class="w-full sm:w-72 bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-[#D4A373] text-[#111111] dark:text-white placeholder-[#8A8A8A] font-sans shadow-sm">
      </div>
    </div>

    <!-- Filter Kategori Cepat -->
    <div class="flex flex-wrap items-center gap-2 pt-2 font-mono" id="blog-kategori-bar">
      <button onclick="filterCatatanKategori('semua')" data-cat="semua" class="cat-pill-btn px-4 py-1.5 rounded-xl text-xs font-bold transition ${kategoriCatatanAktif === 'semua' ? 'bg-[#D4A373] text-[#050505]' : 'bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] text-[#666666] dark:text-[#8A8A8A] hover:text-[#111111] dark:hover:text-white'}">Semua Catatan</button>
      <button onclick="filterCatatanKategori('hidup')" data-cat="hidup" class="cat-pill-btn px-4 py-1.5 rounded-xl text-xs font-bold transition ${kategoriCatatanAktif === 'hidup' ? 'bg-[#D4A373] text-[#050505]' : 'bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] text-[#666666] dark:text-[#8A8A8A] hover:text-[#111111] dark:hover:text-white'}">Refleksi Hidup</button>
      <button onclick="filterCatatanKategori('finansial')" data-cat="finansial" class="cat-pill-btn px-4 py-1.5 rounded-xl text-xs font-bold transition ${kategoriCatatanAktif === 'finansial' ? 'bg-[#D4A373] text-[#050505]' : 'bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] text-[#666666] dark:text-[#8A8A8A] hover:text-[#111111] dark:hover:text-white'}">Keuangan & Bisnis</button>
      <button onclick="filterCatatanKategori('teknologi')" data-cat="teknologi" class="cat-pill-btn px-4 py-1.5 rounded-xl text-xs font-bold transition ${kategoriCatatanAktif === 'teknologi' ? 'bg-[#D4A373] text-[#050505]' : 'bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] text-[#666666] dark:text-[#8A8A8A] hover:text-[#111111] dark:hover:text-white'}">Teknologi & AI</button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-4" id="blog-container"></div>
    <div id="blog-load-more-box" class="text-center pt-4 pb-2"></div>
  `;

  const cached = localStorage.getItem('cache_blog_ilal_v3');
  
  if (dataCatatanBlog.length > 0) {
    renderBlogCards(dataCatatanBlog);
  } else if (cached) {
    try {
      dataCatatanBlog = JSON.parse(cached);
      renderBlogCards(dataCatatanBlog);
    } catch(e) {}
  } else {
    const blogBox = document.getElementById('blog-container');
    if (blogBox) {
      blogBox.innerHTML = `<div class="col-span-full text-center py-16 text-slate-400 text-sm animate-pulse">Menghubungkan ke database...</div>`;
    }
  }

  sinkronkanBlogSupabase();
}

function filterCatatanKategori(kat) {
  kategoriCatatanAktif = kat;
  const buttons = document.querySelectorAll('.cat-pill-btn');
  buttons.forEach(btn => {
    if (btn.getAttribute('data-cat') === kat) {
      btn.className = "cat-pill-btn px-4 py-1.5 rounded-xl text-xs font-bold transition bg-[#D4A373] text-[#050505]";
    } else {
      btn.className = "cat-pill-btn px-4 py-1.5 rounded-xl text-xs font-bold transition bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] text-[#666666] dark:text-[#8A8A8A] hover:text-[#111111] dark:hover:text-white";
    }
  });

  cariBlog();
}

function toggleTampilkanSemuaCatatan() {
  catatanTampilkanSemua = !catatanTampilkanSemua;
  cariBlog();
}

function renderBlogCards(list) {
  const blogBox = document.getElementById('blog-container');
  const loadMoreBox = document.getElementById('blog-load-more-box');
  const daftar = list || dataCatatanBlog;
  if (!blogBox || !daftar) return;

  if (daftar.length === 0) {
    blogBox.innerHTML = `<div class="col-span-full text-center py-16 text-slate-400 text-sm">Tidak ada catatan yang ditemukan.</div>`;
    if (loadMoreBox) loadMoreBox.innerHTML = '';
    return;
  }

  const itemsToShow = (catatanTampilkanSemua || daftar.length <= 4) ? daftar : daftar.slice(0, 4);

  blogBox.innerHTML = itemsToShow.map((b) => {
    const idItem = b.ID ?? b.id ?? '';
    const tgl = formatTanggalRapi(b['Tanggal'] || b.tanggal || '');
    const kat = b['Kategori'] || b.kategori || 'Umum';
    const judul = b['Judul Artikel'] || b.judul || '';
    const ringkasan = b['Ringkasan Cuplikan'] || b.ringkasan || '';
    const views = b.views || b.Views || 0;

    return `
      <article onclick="bukaModalBlog('${idItem}')" class="smooth-zoom-card site-card p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] cursor-pointer group flex flex-col justify-between shadow-sm hover:border-[#D4A373] hover:shadow-md transition duration-300 min-h-[220px] scroll-item-reveal">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-3 text-xs">
            <span class="px-3 py-0.5 rounded-full font-mono text-[11px] font-semibold shrink-0 ${getBadgeKategoriCatatan(kat)}">${kat}</span>
            <div class="flex items-center gap-2 text-[#666666] dark:text-[#8A8A8A] font-mono font-medium shrink-0">
              <span class="flex items-center gap-1 text-[11px]">
                <svg class="w-3.5 h-3.5 text-[#8A8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                <span id="card-views-${idItem}">${views}</span>
              </span>
              <span>•</span>
              <span>${tgl}</span>
            </div>
          </div>
          <h3 class="text-base sm:text-lg font-normal font-serif text-[#111111] dark:text-white group-hover:text-[#8C4E1A] dark:group-hover:text-[#D4A373] transition leading-snug line-clamp-2">${judul}</h3>
          <p class="text-xs sm:text-sm text-[#666666] dark:text-[#8A8A8A] line-clamp-3 leading-relaxed font-sans">${ringkasan}</p>
        </div>
        <div class="pt-4 border-t border-[#E5E5E5] dark:border-[#1F1F1F] flex items-center justify-between text-xs font-mono font-medium text-[#666666] dark:text-[#8A8A8A] group-hover:text-[#8C4E1A] dark:group-hover:text-[#D4A373] mt-4">
          <span>Baca Selengkapnya</span>
          <span class="group-hover:translate-x-1 transition text-[#D4A373]">→</span>
        </div>
      </article>
    `;
  }).join('');

  if (loadMoreBox) {
    if (daftar.length > 4) {
      loadMoreBox.innerHTML = `
        <button onclick="toggleTampilkanSemuaCatatan()" class="px-6 py-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] hover:border-[#D4A373] text-[#111111] dark:text-[#EDEDED] hover:text-[#D4A373] text-xs font-mono font-bold transition shadow-sm inline-flex items-center gap-2 active:scale-95">
          <span>${catatanTampilkanSemua ? 'Tampilkan Lebih Sedikit ↑' : `Tampilkan Semua Catatan (${daftar.length} Catatan) ↓`}</span>
        </button>
      `;
    } else {
      loadMoreBox.innerHTML = '';
    }
  }

  if (typeof window.inisialisasiItemScrollReveal === 'function') {
    window.inisialisasiItemScrollReveal();
  }

  cekDeepLinkArtikel();
}

function cariBlog() {
  const searchInput = document.getElementById('blog-search');
  const q = searchInput ? searchInput.value.toLowerCase().trim() : '';

  let hasil = dataCatatanBlog;

  if (kategoriCatatanAktif !== 'semua') {
    hasil = hasil.filter(b => {
      const k = String(b['Kategori'] || b.kategori || '').toLowerCase();
      if (kategoriCatatanAktif === 'hidup') return k.includes('hidup') || k.includes('pribadi');
      if (kategoriCatatanAktif === 'finansial') return k.includes('finansial') || k.includes('uang') || k.includes('ekonomi') || k.includes('bisnis');
      if (kategoriCatatanAktif === 'teknologi') return k.includes('teknologi') || k.includes('ai') || k.includes('belajar') || k.includes('web');
      return true;
    });
  }

  if (q) {
    hasil = hasil.filter(b => {
      const j = String(b['Judul Artikel'] || b.judul || '').toLowerCase();
      const r = String(b['Ringkasan Cuplikan'] || b.ringkasan || '').toLowerCase();
      const k = String(b['Kategori'] || b.kategori || '').toLowerCase();
      return j.includes(q) || r.includes(q) || k.includes(q);
    });
  }

  renderBlogCards(hasil);
}


async function tambahViewArtikel(itemArtikel, viewsBaru) {
  if (!window.supabaseClient || !itemArtikel) return;

  const idValue = itemArtikel.ID ?? itemArtikel.id;
  if (idValue === undefined || idValue === null) return;

  try {
    const { error } = await window.supabaseClient.rpc('tambah_views_catatan', {
      row_id: String(idValue)
    });

    if (error) {
      await window.supabaseClient
        .from('catatan')
        .update({ views: viewsBaru })
        .eq('ID', String(idValue));
    }
  } catch (err) {
  }
}


function bukaModalBlog(targetId) {
  const b = dataCatatanBlog.find(item => String(item.ID ?? item.id) === String(targetId));
  if (!b) return;

  const idValue = b.ID ?? b.id;
  const viewsSaatIni = parseInt(b.views || b.Views || 0, 10);
  const viewsTampil = viewsSaatIni + 1;

  
  b.views = viewsTampil;
  localStorage.setItem('cache_blog_ilal_v3', JSON.stringify(dataCatatanBlog));

  
  const elCardViews = document.getElementById(`card-views-${idValue}`);
  if (elCardViews) elCardViews.innerText = viewsTampil;

  
  tambahViewArtikel(b, viewsTampil);

  
  document.getElementById('modal-cat').innerText = b['Kategori'] || b.kategori || 'Umum';
  
  const elViewCount = document.getElementById('modal-views-count');
  if (elViewCount) {
    elViewCount.innerText = `${viewsTampil} kali dilihat`;
  }

  document.getElementById('modal-tgl').innerText = formatTanggalRapi(b['Tanggal'] || b.tanggal || '');
  document.getElementById('modal-judul').innerText = b['Judul Artikel'] || b.judul || '';

  const isiEl = document.getElementById('modal-isi');
  isiEl.style.whiteSpace = "pre-line";
  isiEl.className = "text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar";
  isiEl.innerText = b['Isi Lengkap Artikel'] || b.isiLengkap || b['Ringkasan Cuplikan'] || '';

  const linkRef = b['Sumber Referensi'] || b['Sumber URL'] || b['SumberURL'] || b['Link Cover Foto'] || '';
  const sumberEl = document.getElementById('modal-sumber');
  if (linkRef && linkRef.startsWith("http")) {
    sumberEl.innerHTML = `Referensi: <a href="${linkRef}" target="_blank" rel="noopener noreferrer" class="text-white underline font-medium ml-1 break-all">${linkRef}</a>`;
  } else {
    sumberEl.innerHTML = "";
  }

  let shareBox = document.getElementById('modal-share-container');
  if (!shareBox) {
    shareBox = document.createElement('div');
    shareBox.id = 'modal-share-container';
    shareBox.className = 'mt-6 pt-5 border-t border-[#1F1F1F] flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono';
    sumberEl.parentNode.appendChild(shareBox);
  }

  const baseUrl = window.location.origin + window.location.pathname;
  const linkSpesifik = `${baseUrl}?id=${idValue}`;

  const judulEncoded = encodeURIComponent(b['Judul Artikel'] || b.judul || 'Catatan');
  const urlEncoded = encodeURIComponent(linkSpesifik);

    shareBox.innerHTML = `
    <span class="text-[11px] font-medium text-[#8A8A8A] font-mono shrink-0 whitespace-nowrap">Bagikan:</span>
    <div class="flex items-center gap-1.5 flex-nowrap overflow-x-auto font-mono py-0.5">
      <a href="https://api.whatsapp.com/send?text=${judulEncoded}%20${urlEncoded}" target="_blank" rel="noopener noreferrer" 
         class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1D4A27] border border-[#2B6E3A] text-[#FFFFFF] text-[11px] font-medium hover:bg-[#1C2C20] hover:border-[#34D399] transition shrink-0 whitespace-nowrap">
        <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.392-10.416c-4.28 0-7.763 3.483-7.763 7.763 0 1.488.423 2.877 1.155 4.061l-1.423 5.203 5.342-1.401c1.139.68 2.47 1.077 3.896 1.077 4.28 0 7.763-3.483 7.763-7.763 0-4.28-3.483-7.763-7.763-7.763z"/></svg>
        WhatsApp
      </a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${urlEncoded}" target="_blank" rel="noopener noreferrer" 
         class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1E3B68] border border-[#2B5494] text-[#FFFFFF] text-[11px] font-medium hover:bg-[#18243A] hover:border-[#93C5FD] transition shrink-0 whitespace-nowrap">
        <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/></svg>
        Facebook
      </a>
      <a href="https://twitter.com/intent/tweet?text=${judulEncoded}&url=${urlEncoded}" target="_blank" rel="noopener noreferrer" 
         class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#151515] border border-[#2E2E2E] text-[#EDEDED] text-[11px] font-medium hover:bg-[#222222] hover:border-white hover:text-white transition shrink-0 whitespace-nowrap">
        <svg class="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
        X
      </a>
      <a href="https://threads.net/intent/post?text=${judulEncoded}%20${urlEncoded}" target="_blank" rel="noopener noreferrer" 
         class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#593E23] border border-[#7A5530] text-[#FFFFFF] text-[11px] font-medium hover:bg-[#26221A] hover:border-[#E0B285] hover:text-[#FFFFFF] transition shrink-0 whitespace-nowrap">
        <svg class="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19.5c-4.142 0-7.5-3.358-7.5-7.5S7.858 4.5 12 4.5s7.5 3.358 7.5 7.5-3.358 7.5-7.5 7.5zm0-12c-2.485 0-4.5 2.015-4.5 4.5s2.015 4.5 4.5 4.5 4.5-2.015 4.5-4.5-2.015-4.5-4.5-4.5z"/></svg>
        Threads
      </a>
      <button onclick="salinLinkKhusus('${linkSpesifik}', this)" type="button" 
         class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#614529] border border-[#855F38] text-[#FFFFFF] text-[11px] font-medium hover:bg-[#25201A] hover:border-[#D4A373] hover:text-white transition shrink-0 whitespace-nowrap">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
        Salin Link
      </button>
    </div>
  `;

  document.getElementById('modal-reader').classList.remove('hidden');
  const mobileNav = document.getElementById('bottom-navbar-mobile');
  if (mobileNav) mobileNav.classList.add('navbar-keyboard-hidden');
}

function salinLinkKhusus(url, btn) {
  navigator.clipboard.writeText(url).then(() => {
    const teksAwal = btn.innerText;
    btn.innerText = "✓ Tersalin!";
    setTimeout(() => { btn.innerText = teksAwal; }, 2000);
  });
}

function tutupModal() { 
  document.getElementById('modal-reader').classList.add('hidden'); 
  const mobileNav = document.getElementById('bottom-navbar-mobile');
  if (mobileNav) mobileNav.classList.remove('navbar-keyboard-hidden');
  const urlBersih = window.location.origin + window.location.pathname;
  window.history.replaceState({}, document.title, urlBersih);
  cariBlog(); 
}

function cekDeepLinkArtikel() {
  const urlParams = new URLSearchParams(window.location.search);
  const targetId = urlParams.get('id');
  if (targetId && dataCatatanBlog.length > 0) {
    bukaModalBlog(targetId);
  }
}