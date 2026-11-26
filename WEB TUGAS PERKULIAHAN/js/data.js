/**
 * data.js
 * Data awal 8 Mata Kuliah mahasiswa Teknik Informatika (Salwa Della Amalia)
 * Berdasarkan jadwal kelas SIAKAD semester 2026/2027 Ganjil.
 */

const STORAGE_KEY = 'portal_kuliah_salwa_data';

// Katalog mata kuliah tetap dipertahankan, tetapi contoh pertemuan/tugas
// bawaan dihapus agar akun baru tidak berisi data demo.

const DEFAULT_COURSES = [
  {
    id: 'mk-imk',
    code: 'TI25D',
    name: 'Interaksi Manusia & Komputer',
    day: 'Senin',
    time: '11:30:00 s/d 13:00:00',
    room: 'Mahdor D 403',
    faculty: 'FT T. Informatika',
    color: '#3b82f6',
    meetings: [
      {
        id: 'meet-imk-1',
        number: 1,
        title: 'Pengenalan Konsep Dasar Interaksi Manusia & Komputer',
        date: '2026-09-07',
        materials: [
          {
            id: 'mat-imk-101',
            title: 'Slide Pertemuan 1 - Konsep Dasar IMK & Usability.pdf',
            note: 'Pengantar bidang interaksi manusia dan komputer, ergonomi antarmuka pengguna.',
            link: 'https://example.com/materi-imk-1'
          },
          {
            id: 'mat-imk-102',
            title: 'Buku Referensi: Human-Computer Interaction (Alan Dix)',
            note: 'Bab 1 dan 2 sebagai bacaan pendukung materi kuliah.',
            link: ''
          }
        ],
        individualTasks: [
          {
            id: 'ti-imk-101',
            title: 'Analisis Prinsip Usability pada Aplikasi Mobile Kampus',
            desc: 'Review aplikasi mobile akademik dari sisi learnability dan user satisfaction. Buat rangkuman PDF 2 halaman.',
            deadline: '2026-09-14',
            completed: false
          }
        ],
        groupTasks: [
          {
            id: 'tg-imk-101',
            title: 'Pembentukan Tim & Pemilihan Objek Redesign UI/UX',
            desc: 'Bentuk kelompok 3-4 orang dan tentukan 1 website layanan publik yang akan dievaluasi serta diredesain.',
            deadline: '2026-09-21',
            completed: false
          }
        ]
      }
    ]
  },
  {
    id: 'mk-adpl',
    code: 'TI24D',
    name: 'Analisis dan Design PL',
    day: 'Senin',
    time: '13:00:00 s/d 15:30:00',
    room: 'Mahdor D 406',
    faculty: 'FT T. Informatika',
    color: '#8b0000',
    meetings: [
      {
        id: 'meet-adpl-1',
        number: 1,
        title: 'Pengantar Rekayasa Perangkat Lunak & Model SDLC',
        date: '2026-09-07',
        materials: [
          {
            id: 'mat-adpl-101',
            title: 'RPS & Kontrak Perkuliahan Analisis & Desain PL',
            note: 'Silabus perkuliahan selama 16 minggu dan aturan penilaian.',
            link: ''
          },
          {
            id: 'mat-adpl-102',
            title: 'Slide Bab 1: Software Development Life Cycle (SDLC)',
            note: 'Memahami model Waterfall, Agile, Spiral, dan Prototyping.',
            link: 'https://example.com/slide-sdlc'
          }
        ],
        individualTasks: [
          {
            id: 'ti-adpl-101',
            title: 'Resume Karakteristik Model Waterfall vs Agile',
            desc: 'Tuliskan perbedaan mendasar, kelebihan, dan kelemahan masing-masing model dalam laporan singkat.',
            deadline: '2026-09-14',
            completed: true
          }
        ],
        groupTasks: [
          {
            id: 'tg-adpl-101',
            title: 'Penyusunan Proposal Proyek Sistem Perangkat Lunak',
            desc: 'Tiap kelompok menentukan studi kasus aplikasi yang akan dianalisis dan dirancang hingga akhir semester.',
            deadline: '2026-09-28',
            completed: false
          }
        ]
      },
      {
        id: 'meet-adpl-2',
        number: 2,
        title: 'Spesifikasi Kebutuhan Sistem & Pemodelan Use Case',
        date: '2026-09-14',
        materials: [
          {
            id: 'mat-adpl-201',
            title: 'Slide Bab 2: Functional vs Non-Functional Requirements & UML Use Case',
            note: 'Cara mendefinisikan kebutuhan dan menggambar diagram use case standar OMG.',
            link: ''
          }
        ],
        individualTasks: [
          {
            id: 'ti-adpl-201',
            title: 'Latihan Membuat Use Case Diagram & Skenario Use Case',
            desc: 'Gunakan tools Draw.io / StarUML untuk menggambar use case studi kasus sistem pemesanan online.',
            deadline: '2026-09-21',
            completed: false
          }
        ],
        groupTasks: []
      }
    ]
  },
  {
    id: 'mk-pbp',
    code: 'TI24D',
    name: 'Pemograman Berbasis Platform',
    day: 'Senin',
    time: '10:00:00 s/d 12:30:00',
    room: 'Mahdor D 406',
    faculty: 'FT T. Informatika',
    color: '#0284c7',
    meetings: [
      {
        id: 'meet-pbp-1',
        number: 1,
        title: 'Arsitektur Web Modern, DOM Manipulation & JavaScript ES6',
        date: '2026-09-07',
        materials: [
          {
            id: 'mat-pbp-101',
            title: 'Modul Praktikum 1: Pengenalan Environment Web & Git',
            note: 'Panduan setup VS Code, Node.js, dan repositori GitHub.',
            link: ''
          }
        ],
        individualTasks: [
          {
            id: 'ti-pbp-101',
            title: 'Implementasi DOM Manipulation Dinamis',
            desc: 'Membuat mini project to-do list interaktif menggunakan HTML, CSS, dan Vanilla JavaScript.',
            deadline: '2026-09-15',
            completed: false
          }
        ],
        groupTasks: []
      }
    ]
  },
  {
    id: 'mk-tti',
    code: 'TI24D',
    name: 'Tata Tulis Ilmiah (Metodologi Penelitian)',
    day: 'Selasa',
    time: '09:10:00 s/d 11:40:00',
    room: 'Mahdor D 406',
    faculty: 'FT T. Informatika',
    color: '#059669',
    meetings: [
      {
        id: 'meet-tti-1',
        number: 1,
        title: 'Pencarian Topik Riset Bidang Informatika & Studi Literatur',
        date: '2026-09-08',
        materials: [
          {
            id: 'mat-tti-101',
            title: 'Slide: Cara Mencari Jurnal Terindeks Scopus & Sinta',
            note: 'Teknik menggunakan Google Scholar, IEEE Xplore, dan Mendeley.',
            link: ''
          }
        ],
        individualTasks: [
          {
            id: 'ti-tti-101',
            title: 'Review 3 Jurnal Nasional Terindeks Sinta 2',
            desc: 'Buat matriks literatur yang merangkum masalah, metode, dan hasil dari 3 paper terkait kecerdasan buatan.',
            deadline: '2026-09-22',
            completed: false
          }
        ],
        groupTasks: []
      }
    ]
  },
  {
    id: 'mk-pmti',
    code: 'TI24D',
    name: 'Manajemen Proyek Teknologi Informasi',
    day: 'Senin',
    time: '07:30:00 s/d 10:00:00',
    room: 'Mahdor D 406',
    faculty: 'FT T. Informatika',
    color: '#d97706',
    meetings: [
      {
        id: 'meet-pmti-1',
        number: 1,
        title: 'Pengenalan Manajemen Proyek TI & Project Charter',
        date: '2026-09-07',
        materials: [
          {
            id: 'mat-pmti-101',
            title: 'Slide Bab 1: Triple Constraint dalam Proyek TI',
            note: 'Memahami batasan Scope, Time, dan Cost dalam eksekusi proyek perangkat lunak.',
            link: ''
          }
        ],
        individualTasks: [],
        groupTasks: [
          {
            id: 'tg-pmti-101',
            title: 'Penyusunan Dokumen Project Charter',
            desc: 'Buat dokumen project charter lengkap dengan latar belakang, tujuan, stakeholder, dan estimasi waktu.',
            deadline: '2026-09-28',
            completed: false
          }
        ]
      }
    ]
  },
  {
    id: 'mk-aik',
    code: 'TI24D',
    name: 'AIK 4 (Islam dan Ilmu Pengetahuan)',
    day: 'Kamis',
    time: '10:00:00 s/d 11:40:00',
    room: 'Mahdor D 405',
    faculty: 'FT T. Informatika',
    color: '#10b981',
    meetings: [
      {
        id: 'meet-aik-1',
        number: 1,
        title: 'Epistemologi Keilmuan dalam Perspektif Islam',
        date: '2026-09-10',
        materials: [
          {
            id: 'mat-aik-101',
            title: 'Bahan Ajar AIK 4 - Integrasi Islam & Iptek',
            note: 'Materi kajian etika dan moralitas dalam pemanfaatan teknologi kecerdasan buatan.',
            link: ''
          }
        ],
        individualTasks: [
          {
            id: 'ti-aik-101',
            title: 'Esai Reflektif: Etika Algoritma dalam Pandangan Islam',
            desc: 'Tuliskan esai opini 500 kata mengenai tanggung jawab etis seorang software engineer muslim.',
            deadline: '2026-09-24',
            completed: false
          }
        ],
        groupTasks: []
      }
    ]
  },
  {
    id: 'mk-aicp',
    code: '24K2A',
    name: 'AI Computing Platform',
    day: 'Rabu',
    time: '18:00:00 s/d 22:00:00',
    room: 'Mahdor C 303',
    faculty: 'FT T. Informatika',
    color: '#6366f1',
    meetings: [
      {
        id: 'meet-aicp-1',
        number: 1,
        title: 'Infrastruktur Komputasi AI & GPU Acceleration',
        date: '2026-09-09',
        materials: [
          {
            id: 'mat-aicp-101',
            title: 'Slide: Pengenalan CUDA, TensorRT, dan Cloud Computing AI',
            note: 'Arsitektur hardware dan framework komputasi modern untuk deep learning.',
            link: ''
          }
        ],
        individualTasks: [
          {
            id: 'ti-aicp-101',
            title: 'Setup Environment Google Colab & PyTorch GPU',
            desc: 'Jalankan script benchmarking tensor perkalian matriks menggunakan CPU vs CUDA GPU.',
            deadline: '2026-09-23',
            completed: false
          }
        ],
        groupTasks: []
      }
    ]
  },
  {
    id: 'mk-arvr',
    code: '24K2B',
    name: 'Teknologi AR/VR',
    day: 'Selasa',
    time: '13:00:00 s/d 15:30:00',
    room: 'Mahdor D 406',
    faculty: 'FT T. Informatika',
    color: '#ec4899',
    meetings: [
      {
        id: 'meet-arvr-1',
        number: 1,
        title: 'Pengantar Immersive Technology (Virtual & Augmented Reality)',
        date: '2026-09-08',
        materials: [
          {
            id: 'mat-arvr-101',
            title: 'Pengenalan Unity 3D & AR Foundation Toolkit',
            note: 'Slide dasar perancangan lingkungan spasial 3 dimensi.',
            link: ''
          }
        ],
        individualTasks: [],
        groupTasks: [
          {
            id: 'tg-arvr-101',
            title: 'Rancangan Konsep Aplikasi AR Interaktif Edukasi',
            desc: 'Buat storyboard dan user flow untuk aplikasi AR berbasis target image.',
            deadline: '2026-09-29',
            completed: false
          }
        ]
      }
    ]
  }
]; 
const EMPTY_DEFAULT_COURSES = DEFAULT_COURSES.map(course => ({
    ...course,
    meetings: []
}));

/**
 * Data lokal hanya menjadi cache sementara. Sumber utama setelah login
 * adalah Supabase melalui SupabaseStore.
 */
function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.warn('Cache lokal tidak dapat dibaca:', e);
  }
  return JSON.parse(JSON.stringify(EMPTY_DEFAULT_COURSES));
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (window.SupabaseStore && window.SupabaseStore.isReady()) {
    window.SupabaseStore.saveCourses(data).catch(error => {
      console.error('Gagal menyimpan data ke Supabase:', error);
      window.dispatchEvent(new CustomEvent('supabase-save-error', { detail: error }));
    });
  }
}

function resetData() {
  const clean = JSON.parse(JSON.stringify(EMPTY_DEFAULT_COURSES));
  saveData(clean);
  return clean;
}
