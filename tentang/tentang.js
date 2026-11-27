
function getStyleInstansi(nama) {
  if (nama.includes('Universitas')) {
    return {
      box: 'bg-[#2A5E3A] border border-[#387B4D]',
      tahun: 'text-[#52A36E]'
    };
  } else if (nama.includes('SMK')) {
    return {
      box: 'bg-[#8A5E35] border border-[#A67545]',
      tahun: 'text-[#D4A373]'
    };
  } else if (nama.includes('Mts')) {
    return {
      box: 'bg-[#29575C] border border-[#38747B]',
      tahun: 'text-[#5EB8C0]'
    };
  } else if (nama.includes('MI')) {
    return {
      box: 'bg-[#7A3F2F] border border-[#965240]',
      tahun: 'text-[#C87D65]'
    };
  } else {
    return {
      box: 'bg-[#7A6335] border border-[#947840]',
      tahun: 'text-[#E0A96D]'
    };
  }
}

const masterDataPendidikan = [
  {
    "no": 1,
    "Nama Instansi": "MI Mathla'ul Anwar",
    "Jurusan / Tingkat": "Pendidikan Dasar",
    "Tahun": "2013 - 2018",
    "Status": "Lulus",
    "Tag": "MI"
  },
  {
    "no": 2,
    "Nama Instansi": "MTs Negeri 2 Pringsewu",
    "Jurusan / Tingkat": "Pendidikan Menengah Pertama",
    "Tahun": "2018 - 2021",
    "Status": "Lulus",
    "Tag": "MTs"
  },
  {
    "no": 3,
    "Nama Instansi": "SMK Negeri Sukoharjo",
    "Jurusan / Tingkat": "Desain Komunikasi Visual (DKV)",
    "Tahun": "2021 - 2024",
    "Status": "Lulus",
    "Tag": "SMK"
  },
  {
    "no": 4,
    "Nama Instansi": "Universitas Terbuka",
    "Jurusan / Tingkat": "Ilmu Hukum • Pendidikan Tinggi",
    "Tahun": "Saat Ini",
    "Status": "Aktif",
    "Tag": "Kuliah"
  }
];

const masterDataPengalaman = [
  {
    "no": 1,
    "Nama Instansi": "Percetakan 711",
    "Peran": "Desain & Produksi Cetak",
    "Deskripsi": "Praktik Kerja Lapangan (PKL) • Pringsewu, Lampung",
    "Tahun": "2023",
    "Status": "Selesai",
    "Tag": "PKL"
  },
  {
    "no": 2,
    "Nama Instansi": "Freelance & Karya Mandiri",
    "Peran": "Pelajar dan Freelancer",
    "Deskripsi": "Desain komunikasi visual, fotografi, dan pengoperasian komputer",
    "Tahun": "Sejak 2022",
    "Status": "Mandiri",
    "Tag": "Freelance"
  },
  {
    "no": 3,
    "Nama Instansi": "株式会社トーチク",
    "Peran": "Peternakan Ayam Petelur",
    "Deskripsi": "Program Magang Internasional • Disiplin & Kemandirian Kerja di Jepang",
    "Tahun": "2024 - Sekarang",
    "Status": "Aktif",
    "Tag": "Intern"
  },
  {
    "no": 4,
    "Nama Instansi": "Jepangin",
    "Peran": "Founder",
    "Deskripsi": "Platform & ekosistem pembelajaran bahasa Jepang interaktif",
    "Tahun": "Saat Ini",
    "Status": "Aktif",
    "Tag": "Founder",
    "Link": "https://jepangin.web.id"
  }
];

function getBadgeColorKyoto(tag) {
  const t = String(tag || '').toLowerCase();
  if (t.includes('aktif') || t.includes('founder')) return 'bg-[#52A36E] text-[#050505]';
  if (t.includes('intern') || t.includes('magang')) return 'bg-[#D4A373] text-[#050505]';
  if (t.includes('pkl')) return 'bg-[#C87D65] text-[#050505]';
  if (t.includes('freelance') || t.includes('lulus') || t.includes('mts')) return 'bg-[#5EB8C0] text-[#050505]';
  return 'bg-[#D4A373] text-[#050505]';
}

function renderTentang() {
  const container = document.getElementById('sec-tentang');
  if (!container) return;

  container.innerHTML = `
    <div class="text-center max-w-3xl mx-auto space-y-2 sm:space-y-3">
      <span class="px-4 py-1.5 rounded-full bg-[#D4A373] text-[#050505] text-xs font-mono font-black tracking-wider uppercase inline-block shadow-sm">Tentang Saya</span>
      <h2 class="text-3xl sm:text-5xl font-normal font-serif text-[#1A1A1A] dark:text-[#F5E6D3]">Refleksi Diri & <span class="text-[#D4A373]">Perjalanan</span></h2>
    </div>

    <div class="max-w-4xl mx-auto space-y-6">
      <div class="smooth-zoom-card site-card p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] shadow-sm space-y-5 text-base sm:text-lg leading-relaxed cursor-default text-[#333333] dark:text-[#EDEDED] font-sans scroll-item-reveal">
        <p>Nama saya <b>I'lal Jalalludin Syahputra</b>. Saat ini saya menjalani kehidupan di Jepang dan bekerja di bidang <b>poultry farming</b>, khususnya dalam lingkungan peternakan ayam. Pengalaman ini menjadi bagian penting dari perjalanan saya karena mengajarkan banyak hal tentang <i>discipline, responsibility, teamwork</i>, dan bagaimana pekerjaan sederhana sekalipun membutuhkan ketelitian dan konsistensi.</p>
        <p>Di sisi lain, saya memiliki background <b>Desain Komunikasi Visual (DKV)</b> yang membuat saya tetap dekat dengan dunia kreatif. <i>Graphic design, photography, visual communication</i>, hingga <i>digital content</i> menjadi beberapa bidang yang saya sukai dan terus saya kembangkan. Saya juga tertarik pada data processing, computer operation, dan pemanfaatan teknologi modern untuk membuat pekerjaan menjadi lebih efektif.</p>
        <p>Bagi saya, teknologi bukan sekadar sesuatu untuk digunakan, tetapi juga ruang untuk terus belajar. Saya mendirikan <a href="https://jepangin.web.id" target="_blank" rel="noopener noreferrer" class="text-[#D4A373] font-bold underline hover:text-[#E0B285]">Jepangin</a> sebagai sarana berbagi catatan dan media belajar bahasa Jepang interaktif.</p>
        <p>Selain bekerja dan mengembangkan skill, saya sedang menempuh pendidikan <b>Ilmu Hukum di Universitas Terbuka</b>. Saya melihat hukum sebagai bidang yang berbeda dari dunia kreatif dan peternakan yang saya jalani, tetapi justru dari perbedaan itulah saya mendapatkan perspektif baru.</p>
      </div>

      <div class="smooth-zoom-card site-card p-7 sm:p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#0F0F0F] border-l-4 border-[#D4A373] border border-[#E5E5E5] dark:border-[#1F1F1F] text-[#333333] dark:text-[#EDEDED] space-y-2 cursor-default scroll-item-reveal">
        <p class="italic text-base sm:text-lg font-normal font-serif leading-relaxed text-[#1A1A1A] dark:text-[#EDEDED]">
          “hakikat hidup itu berkembang menurut kodrat iramanya masing-masing menuju kesempurnaan” dan kehidupan manusia yang melalui “tingkat ke tingkat”, sementara apa yang sebenarnya dicari manusia disebut telah tersimpan di dalam hati nuraninya.
        </p>
        <p class="text-xs font-mono font-medium text-[#666666] dark:text-[#8A8A8A]">— Persaudaraan Setia Hati Terate</p>
      </div>
    </div>

    <!-- Education & Experience (2 Kolom Berdampingan ala Blogspot) -->
    <div class="space-y-8 pt-8">
      <div class="text-center space-y-2">
        <span class="px-4 py-1.5 rounded-full bg-[#52A36E] text-[#050505] text-xs font-mono font-black tracking-wider uppercase shadow-sm">Linimasa & Jejak Langkah</span>
        <h3 class="text-3xl sm:text-4xl font-normal font-serif text-[#1A1A1A] dark:text-[#F5E6D3]">Education & <span class="text-[#D4A373]">Experience</span></h3>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <!-- Kolom Kiri: Riwayat Pendidikan -->
        <div class="space-y-4">
          <div class="flex items-center gap-2.5 pb-2 border-b border-[#E5E5E5] dark:border-[#1F1F1F]">
            <svg class="w-5 h-5 text-[#D4A373]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
            <h4 class="text-xl font-normal font-serif text-[#111111] dark:text-white">Educational Background</h4>
          </div>
          <div class="relative pl-8 space-y-4" id="timeline-col-edu">
            <div class="timeline-vertical-stem"></div>
            ${masterDataPendidikan.map(p => `
              <div class="relative scroll-item-reveal timeline-step-wrapper" data-step="${p.no}" data-col="edu">
                <div class="timeline-step-num absolute -left-8 top-4 w-7 h-7 rounded-full bg-[#E5E5E5] dark:bg-[#1F1F1F] text-[#444444] dark:text-[#EDEDED] font-mono font-black text-xs flex items-center justify-center shadow-md border-2 border-white dark:border-[#050505] z-10 transition-all duration-300" data-num-step="${p.no}">
                  ${p.no}
                </div>
                <div class="timeline-step-card smooth-zoom-card site-card p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] shadow-sm transition-all duration-300 cursor-pointer" data-card-step="${p.no}">
                  <div class="flex items-center justify-between gap-2 mb-1 font-mono">
                    <span class="text-xs font-semibold text-[#8C4E1A] dark:text-[#D4A373]">${p.Tahun}</span>
                    <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${getBadgeColorKyoto(p.Status)}">
                      ${p.Status}
                    </span>
                  </div>
                  <h5 class="text-base font-normal font-serif text-[#111111] dark:text-white leading-snug">${p['Nama Instansi']}</h5>
                  <p class="text-xs text-[#666666] dark:text-[#8A8A8A] font-sans mt-0.5">${p['Jurusan / Tingkat']}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Kolom Kanan: Pengalaman Kerja -->
        <div class="space-y-4">
          <div class="flex items-center gap-2.5 pb-2 border-b border-[#E5E5E5] dark:border-[#1F1F1F]">
            <svg class="w-5 h-5 text-[#52A36E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <h4 class="text-xl font-normal font-serif text-[#111111] dark:text-white">Work Experience</h4>
          </div>
          <div class="relative pl-8 space-y-4" id="timeline-col-work">
            <div class="timeline-vertical-stem"></div>
            ${masterDataPengalaman.map(w => `
              <div class="relative scroll-item-reveal timeline-step-wrapper" data-step="${w.no}" data-col="work">
                <div class="timeline-step-num absolute -left-8 top-4 w-7 h-7 rounded-full bg-[#E5E5E5] dark:bg-[#1F1F1F] text-[#444444] dark:text-[#EDEDED] font-mono font-black text-xs flex items-center justify-center shadow-md border-2 border-white dark:border-[#050505] z-10 transition-all duration-300" data-num-step="${w.no}">
                  ${w.no}
                </div>
                <div class="timeline-step-card smooth-zoom-card site-card p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#0F0F0F] border border-[#E5E5E5] dark:border-[#1F1F1F] shadow-sm transition-all duration-300 cursor-pointer" data-card-step="${w.no}">
                  <div class="flex items-center justify-between gap-2 mb-1 font-mono">
                    <span class="text-xs font-semibold text-[#2D6A42] dark:text-[#52A36E]">${w.Tahun}</span>
                    <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${getBadgeColorKyoto(w.Tag)}">
                      ${w.Tag}
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    ${w.Link ? `
                      <a href="${w.Link}" target="_blank" rel="noopener noreferrer" class="group/link inline-flex items-center gap-1.5 text-[#8C4E1A] dark:text-[#D4A373] hover:underline font-bold text-base sm:text-lg font-serif">
                        ${w['Nama Instansi']}
                        <svg class="w-3.5 h-3.5 inline group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                      </a>
                    ` : `
                      <h5 class="text-base sm:text-lg font-normal font-serif text-[#111111] dark:text-white leading-snug">${w['Nama Instansi']}</h5>
                    `}
                  </div>
                  <p class="text-xs font-medium text-[#444444] dark:text-[#CCCCCC] font-mono mt-0.5">${w.Peran}</p>
                  <p class="text-xs text-[#666666] dark:text-[#8A8A8A] font-sans mt-1 leading-relaxed">${w.Deskripsi}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  if (typeof window.inisialisasiItemScrollReveal === 'function') {
    window.inisialisasiItemScrollReveal();
  }
  inisialisasiTimelineStepGlow();
}

function inisialisasiTimelineStepGlow() {
  const wrappers = Array.from(document.querySelectorAll('.timeline-step-wrapper'));
  if (wrappers.length === 0) return;

  function updateActiveStepOnScroll() {
    const isDesktop = window.innerWidth >= 1024;
    const triggerY = window.innerHeight * 0.52;

    if (isDesktop) {
      // Di desktop: baris 1-4 berdampingan sinkron (Edu & Work menyala bareng)
      let closestStep = 1;
      let minDistance = Infinity;

      [1, 2, 3, 4].forEach(stepNum => {
        const item = wrappers.find(w => w.getAttribute('data-step') === String(stepNum));
        if (item) {
          const rect = item.getBoundingClientRect();
          const dist = Math.abs(rect.top + rect.height / 2 - triggerY);
          if (dist < minDistance && rect.top < window.innerHeight && rect.bottom > 0) {
            minDistance = dist;
            closestStep = stepNum;
          }
        }
      });

      wrappers.forEach(w => {
        const s = parseInt(w.getAttribute('data-step') || '0', 10);
        const card = w.querySelector('.timeline-step-card');
        const num = w.querySelector('.timeline-step-num');
        if (s === closestStep) {
          card?.classList.add('step-active');
          num?.classList.add('step-active');
        } else {
          card?.classList.remove('step-active');
          num?.classList.remove('step-active');
        }
      });
    } else {
      // Di mobile: Edu dulu 1..4 lalu Work 1..4 bergantian sesuai posisi scroll
      let activeWrapper = null;
      let minDistance = Infinity;

      wrappers.forEach(w => {
        const rect = w.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - triggerY);
        if (dist < minDistance && rect.top < window.innerHeight && rect.bottom > 0) {
          minDistance = dist;
          activeWrapper = w;
        }
      });

      wrappers.forEach(w => {
        const card = w.querySelector('.timeline-step-card');
        const num = w.querySelector('.timeline-step-num');
        if (w === activeWrapper) {
          card?.classList.add('step-active');
          num?.classList.add('step-active');
        } else {
          card?.classList.remove('step-active');
          num?.classList.remove('step-active');
        }
      });
    }
  }

  window.removeEventListener('scroll', updateActiveStepOnScroll);
  window.addEventListener('scroll', updateActiveStepOnScroll, { passive: true });
  updateActiveStepOnScroll();

  // Hover & click interaction
  wrappers.forEach(w => {
    w.addEventListener('mouseenter', () => {
      const step = w.getAttribute('data-step');
      const isDesktop = window.innerWidth >= 1024;
      wrappers.forEach(other => {
        const matches = isDesktop ? other.getAttribute('data-step') === step : other === w;
        const card = other.querySelector('.timeline-step-card');
        const num = other.querySelector('.timeline-step-num');
        if (matches) {
          card?.classList.add('step-active');
          num?.classList.add('step-active');
        } else {
          card?.classList.remove('step-active');
          num?.classList.remove('step-active');
        }
      });
    });
  });
}