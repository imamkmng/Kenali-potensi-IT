export type Category = 'dev' | 'design' | 'marketing' | 'data_ai' | 'comm_admin';

export interface Profession {
  id: string;
  title: string;
  category: Category;
  description: string;
  essayTasks: string[];
}

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    category: Category;
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Apa yang paling kamu suka lakukan di waktu luang?",
    options: [
      { text: "Menggambar, mengedit foto/video, atau mendengarkan musik", category: "design" },
      { text: "Bermain game strategi, mengotak-atik komputer, atau memecahkan teka-teki", category: "dev" },
      { text: "Menulis cerita, bermain media sosial, atau membuat tren baru", category: "marketing" },
      { text: "Membaca fakta unik, mencari pola, atau mencoba teknologi AI terbaru", category: "data_ai" },
      { text: "Mengobrol dengan teman, membantu orang lain, atau belajar bahasa asing", category: "comm_admin" }
    ]
  },
  {
    id: 2,
    text: "Jika ada tugas kelompok yang rumit, apa peranmu?",
    options: [
      { text: "Membuat presentasi menjadi sangat indah dan menarik", category: "design" },
      { text: "Membangun sistem kerja atau mencari tahu solusi teknisnya", category: "dev" },
      { text: "Mempresentasikan hasil dan mempromosikan ide kelompok", category: "marketing" },
      { text: "Mengumpulkan data, menganalisis informasi, dan menyusun fakta", category: "data_ai" },
      { text: "Mengatur jadwal, membagi tugas, atau menerjemahkan referensi", category: "comm_admin" }
    ]
  },
  {
    id: 3,
    text: "Pilih lingkungan kerja impianmu di masa depan:",
    options: [
      { text: "Studio kreatif yang penuh warna dan alat desain", category: "design" },
      { text: "Ruangan tenang dengan dua monitor penuh kode", category: "dev" },
      { text: "Kafe yang nyaman sambil memantau tren viral terbaru", category: "marketing" },
      { text: "Laboratorium digital tempat memprediksi masa depan dengan data", category: "data_ai" },
      { text: "Di mana saja asalkan bisa terhubung dan berkomunikasi dengan klien", category: "comm_admin" }
    ]
  },
  {
    id: 4,
    text: "Topik apa yang paling membuatmu penasaran?",
    options: [
      { text: "Bagaimana film animasi atau efek visual dibuat", category: "design" },
      { text: "Bagaimana cara kerja aplikasi atau keamanan sebuah website", category: "dev" },
      { text: "Bagaimana sebuah video bisa FYP atau viral di internet", category: "marketing" },
      { text: "Bagaimana ChatGPT bisa pintar dan cara kerja algoritma", category: "data_ai" },
      { text: "Bagaimana cara berbisnis online atau berkomunikasi lintas budaya", category: "comm_admin" }
    ]
  },
  {
    id: 5,
    text: "Skill apa yang paling ingin kamu kuasai?",
    options: [
      { text: "Menciptakan karya visual yang memukau mata", category: "design" },
      { text: "Membuat program atau sistem yang anti-hacker", category: "dev" },
      { text: "Mempengaruhi orang lain lewat kata-kata dan konten", category: "marketing" },
      { text: "Membaca masa depan lewat data dan mengendalikan AI", category: "data_ai" },
      { text: "Berbicara di depan umum, mengelola bisnis, atau menguasai banyak bahasa", category: "comm_admin" }
    ]
  },
  {
    id: 6,
    text: "Bagaimana cara kamu biasanya menyelesaikan masalah?",
    options: [
      { text: "Mencari referensi visual dan membuat sketsa solusi", category: "design" },
      { text: "Memecah masalah menjadi bagian kecil dan menyelesaikannya secara logis", category: "dev" },
      { text: "Mencari tahu apa yang disukai orang lain dan membuat strategi kampanye", category: "marketing" },
      { text: "Mengumpulkan data pendukung dan mencari pola dari masalah sebelumnya", category: "data_ai" },
      { text: "Berdiskusi dengan orang lain dan mencari jalan tengah bersama", category: "comm_admin" }
    ]
  },
  {
    id: 7,
    text: "Aplikasi apa yang paling sering kamu buka di HP-mu?",
    options: [
      { text: "Pinterest, Instagram (untuk melihat seni/desain), atau aplikasi edit foto/video", category: "design" },
      { text: "GitHub, StackOverflow, atau game yang membutuhkan strategi tinggi", category: "dev" },
      { text: "TikTok, X (Twitter), atau Instagram (untuk melihat tren viral)", category: "marketing" },
      { text: "Aplikasi berita teknologi, tracker kebiasaan, atau mencoba bot AI", category: "data_ai" },
      { text: "WhatsApp, Telegram, atau aplikasi belajar bahasa dan komunitas", category: "comm_admin" }
    ]
  },
  {
    id: 8,
    text: "Jika kamu diberi modal untuk membuat startup, produk apa yang akan kamu buat?",
    options: [
      { text: "Aplikasi dengan antarmuka super cantik dan animasi memukau", category: "design" },
      { text: "Software canggih yang bisa menyelesaikan masalah teknis yang rumit", category: "dev" },
      { text: "Platform e-commerce atau media sosial baru yang adiktif", category: "marketing" },
      { text: "Mesin pencari pintar atau alat prediksi menggunakan kecerdasan buatan", category: "data_ai" },
      { text: "Platform edukasi online atau layanan asisten virtual untuk bisnis", category: "comm_admin" }
    ]
  },
  {
    id: 9,
    text: "Apa reaksi pertamamu saat melihat website yang loading-nya lambat atau error?",
    options: [
      { text: "Tampilannya berantakan sekali, tombolnya tidak pas.", category: "design" },
      { text: "Pasti ada bug di kodenya atau servernya bermasalah, coba inspect element!", category: "dev" },
      { text: "Wah, mereka bisa kehilangan banyak pelanggan kalau begini.", category: "marketing" },
      { text: "Berapa banyak data yang gagal diproses karena error ini ya?", category: "data_ai" },
      { text: "Aku harus segera lapor ke customer service atau mencari alternatif lain.", category: "comm_admin" }
    ]
  },
  {
    id: 10,
    text: "Buku, artikel, atau tontonan seperti apa yang paling menarik buatmu?",
    options: [
      { text: "Tutorial efek visual, teori warna, atau dokumenter seni", category: "design" },
      { text: "Cara membuat aplikasi, keamanan siber, atau teknologi komputasi awan", category: "dev" },
      { text: "Kisah sukses brand, cara viral di internet, atau psikologi konsumen", category: "marketing" },
      { text: "Perkembangan AI terbaru, analisis statistik, atau sains masa depan", category: "data_ai" },
      { text: "Tips public speaking, cara mengelola bisnis, atau belajar bahasa asing", category: "comm_admin" }
    ]
  }
];

export const professions: Profession[] = [
  // Developer & IT
  {
    id: "web_dev",
    title: "Web Developer (Frontend, Backend, atau Fullstack)",
    category: "dev",
    description: "Kamu adalah arsitek dunia maya! Kamu suka membangun website dari nol, memastikan tampilannya bagus, dan sistemnya berjalan lancar.",
    essayTasks: [
      "Buatlah esai singkat tentang bagaimana sebuah website dapat membantu UMKM di daerahmu untuk berkembang.",
      "Jelaskan perbedaan peran antara Frontend dan Backend Developer dalam pembuatan sebuah website."
    ]
  },
  {
    id: "mobile_dev",
    title: "Mobile App Developer (Android/iOS)",
    category: "dev",
    description: "Kamu adalah pencipta aplikasi di genggaman tangan! Kamu suka membuat aplikasi smartphone yang memudahkan hidup banyak orang.",
    essayTasks: [
      "Rancanglah ide sebuah aplikasi mobile yang dapat membantu siswa belajar lebih efektif. Jelaskan fitur utamanya!",
      "Menurutmu, apa tantangan terbesar dalam membuat aplikasi yang akan digunakan oleh jutaan orang?"
    ]
  },
  {
    id: "qa_tester",
    title: "Software Quality Assurance (QA) Tester",
    category: "dev",
    description: "Kamu adalah detektif bug! Kamu memiliki mata yang jeli untuk menemukan kesalahan dalam aplikasi sebelum dirilis ke publik.",
    essayTasks: [
      "Mengapa sebuah aplikasi harus diuji (testing) dengan ketat sebelum dirilis ke publik? Apa akibatnya jika tidak diuji?",
      "Ceritakan pengalamanmu saat menemukan 'bug' atau error pada aplikasi yang sering kamu gunakan. Bagaimana perasaanmu?"
    ]
  },
  {
    id: "cloud_engineer",
    title: "Cloud Architect / Engineer",
    category: "dev",
    description: "Kamu adalah penguasa awan digital! Kamu merancang dan mengelola server internet agar aplikasi tidak pernah down.",
    essayTasks: [
      "Jelaskan secara sederhana apa itu 'Cloud Computing' (Komputasi Awan) kepada seseorang yang tidak mengerti teknologi.",
      "Mengapa perusahaan besar seperti Netflix atau Gojek sangat bergantung pada teknologi Cloud?"
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst",
    category: "dev",
    description: "Kamu adalah pahlawan keamanan digital! Kamu melindungi sistem, jaringan, dan data dari serangan hacker jahat.",
    essayTasks: [
      "Sebutkan 3 cara sederhana yang bisa dilakukan siswa untuk menjaga keamanan data pribadi mereka di internet.",
      "Bagaimana dampak sosial jika sebuah rumah sakit atau bank mengalami kebocoran data akibat serangan siber?"
    ]
  },

  // Design & Multimedia
  {
    id: "uiux",
    title: "UI/UX Designer",
    category: "design",
    description: "Kamu adalah perancang pengalaman! Kamu tidak hanya membuat aplikasi terlihat cantik (UI), tapi juga sangat mudah digunakan (UX).",
    essayTasks: [
      "Pilih satu aplikasi yang paling sering kamu gunakan. Jelaskan apa yang membuat tampilannya menarik dan mudah digunakan (atau sebaliknya).",
      "Mengapa empati terhadap pengguna sangat penting bagi seorang UI/UX Designer?"
    ]
  },
  {
    id: "graphic_designer",
    title: "Graphic Designer",
    category: "design",
    description: "Kamu adalah komunikator visual! Kamu menyampaikan pesan dan emosi melalui gambar, warna, dan tipografi.",
    essayTasks: [
      "Jelaskan peran desain grafis dalam menyampaikan pesan kampanye sosial (misalnya kampanye anti-hoax atau peduli lingkungan).",
      "Menurutmu, apakah AI pembuat gambar (seperti Midjourney/Canva AI) akan menggantikan desainer grafis? Berikan alasanmu."
    ]
  },
  {
    id: "video_editor",
    title: "Video Editor",
    category: "design",
    description: "Kamu adalah pencerita ajaib! Kamu merangkai potongan-potongan video menjadi sebuah cerita yang utuh dan menggugah perasaan.",
    essayTasks: [
      "Mengapa video pendek (seperti Reels/TikTok) sangat populer saat ini? Jelaskan dari sudut pandang editing dan psikologi penonton.",
      "Sebutkan elemen-elemen penting dalam mengedit video agar penonton tidak bosan di 3 detik pertama."
    ]
  },
  {
    id: "motion_graphic",
    title: "Motion Graphic Designer",
    category: "design",
    description: "Kamu adalah penghidup gambar statis! Kamu membuat desain grafis menjadi bergerak dan lebih interaktif.",
    essayTasks: [
      "Jelaskan perbedaan antara desain grafis biasa dan motion graphic, serta sebutkan contoh penggunaannya di dunia nyata.",
      "Bagaimana animasi atau motion graphic dapat membantu menjelaskan materi pelajaran yang sulit?"
    ]
  },

  // Marketing & Content
  {
    id: "socmed_manager",
    title: "Social Media Manager",
    category: "marketing",
    description: "Kamu adalah suara brand di dunia maya! Kamu tahu cara berinteraksi dengan audiens dan membuat konten yang relevan.",
    essayTasks: [
      "Buatlah strategi singkat (esai 1-2 paragraf) untuk mempromosikan acara pentas seni sekolah melalui Instagram atau TikTok.",
      "Bagaimana cara menghadapi komentar negatif atau 'haters' di media sosial sebuah brand?"
    ]
  },
  {
    id: "digital_marketer",
    title: "Digital Marketer (SEO, SEM, & Ads Specialist)",
    category: "marketing",
    description: "Kamu adalah ahli strategi pertumbuhan! Kamu menggunakan data dan iklan untuk memastikan produk dilihat oleh orang yang tepat.",
    essayTasks: [
      "Apa perbedaan antara SEO (Search Engine Optimization) dan iklan berbayar (Ads)? Kapan sebaiknya keduanya digunakan?",
      "Jelaskan bagaimana algoritma iklan di media sosial bisa tahu barang apa yang sedang kamu inginkan."
    ]
  },
  {
    id: "content_creator",
    title: "Content Creator (TikTok, YouTube, Instagram)",
    category: "marketing",
    description: "Kamu adalah bintang digital! Kamu memiliki ide-ide segar untuk menghibur, mengedukasi, atau menginspirasi banyak orang.",
    essayTasks: [
      "Menurutmu, apa tanggung jawab moral seorang content creator terhadap audiensnya, terutama anak-anak?",
      "Jika kamu menjadi seorang YouTuber, konten edukasi seperti apa yang ingin kamu buat dan mengapa?"
    ]
  },
  {
    id: "copywriter",
    title: "Copywriter & Content Writer",
    category: "marketing",
    description: "Kamu adalah penyihir kata-kata! Tulisanmu bisa membuat orang tertawa, menangis, atau bahkan membeli sebuah produk.",
    essayTasks: [
      "Tuliskan satu paragraf persuasif (copywriting) untuk mengajak teman-temanmu mengurangi penggunaan plastik di sekolah.",
      "Apa perbedaan antara menulis untuk buku pelajaran dan menulis untuk artikel blog di internet?"
    ]
  },

  // Data & AI
  {
    id: "data_analyst",
    title: "Data Analyst / Data Scientist",
    category: "data_ai",
    description: "Kamu adalah peramal masa depan dengan angka! Kamu mengubah tumpukan data yang membosankan menjadi informasi yang sangat berharga.",
    essayTasks: [
      "Mengapa data sering disebut sebagai 'minyak baru' (the new oil) di era digital? Berikan contoh pemanfaatannya.",
      "Jelaskan bahaya dari bias data (data bias) jika digunakan untuk mengambil keputusan penting."
    ]
  },
  {
    id: "prompt_engineer",
    title: "AI Prompt Engineer",
    category: "data_ai",
    description: "Kamu adalah pembisik AI! Kamu tahu persis kata-kata apa yang harus diketik agar AI memberikan hasil yang paling akurat dan kreatif.",
    essayTasks: [
      "Jelaskan bagaimana AI (seperti ChatGPT) dapat membantu proses belajarmu, dan apa risiko jika kita terlalu bergantung padanya.",
      "Buatlah contoh 'prompt' (perintah) yang sangat detail untuk meminta AI membuatkan jadwal belajar persiapan ujian."
    ]
  },

  // Communication & Administration
  {
    id: "virtual_assistant",
    title: "Virtual Assistant",
    category: "comm_admin",
    description: "Kamu adalah pahlawan di balik layar! Kamu sangat terorganisir dan membantu para profesional mengurus jadwal serta pekerjaan administratif dari jarak jauh.",
    essayTasks: [
      "Sebutkan 3 keterampilan utama yang harus dimiliki seorang Virtual Assistant agar dapat bekerja secara efisien dari jarak jauh.",
      "Bagaimana teknologi internet mengubah cara orang bekerja dari yang dulunya harus ke kantor menjadi bisa dari rumah?"
    ]
  },
  {
    id: "online_tutor",
    title: "Online Tutor / Pengajar Daring",
    category: "comm_admin",
    description: "Kamu adalah pahlawan pendidikan tanpa batas ruang! Kamu membagikan ilmu dan keahlianmu kepada siswa di seluruh dunia.",
    essayTasks: [
      "Apa tantangan terbesar dalam mengajar secara online dibandingkan tatap muka, dan bagaimana cara mengatasinya?",
      "Sebutkan alat-alat teknologi (software/hardware) yang wajib dimiliki oleh seorang pengajar daring yang profesional."
    ]
  },
  {
    id: "translator",
    title: "Translator / Penerjemah Bahasa",
    category: "comm_admin",
    description: "Kamu adalah jembatan budaya! Kamu menghubungkan orang-orang dari berbagai negara dengan menerjemahkan bahasa dan konteks budaya.",
    essayTasks: [
      "Mengapa aplikasi penerjemah seperti Google Translate belum bisa sepenuhnya menggantikan peran penerjemah manusia? Berikan contoh kasusnya.",
      "Jelaskan pentingnya memahami budaya negara asal saat menerjemahkan sebuah film atau novel."
    ]
  },
  {
    id: "voice_over",
    title: "Voice Over Artist",
    category: "comm_admin",
    description: "Kamu adalah aktor suara! Suaramu bisa menghidupkan karakter animasi, membuat iklan lebih menarik, atau menenangkan pendengar.",
    essayTasks: [
      "Jelaskan mengapa intonasi dan artikulasi suara sangat penting dalam sebuah iklan atau video dokumenter.",
      "Bagaimana perkembangan teknologi AI pembuat suara (AI Voice) berdampak pada profesi Voice Over Artist?"
    ]
  },
  {
    id: "dropshipper",
    title: "Dropshipper / Reseller Online",
    category: "comm_admin",
    description: "Kamu adalah pengusaha digital yang cerdik! Kamu tahu cara menjual barang dan membaca peluang pasar tanpa harus memproduksi barang sendiri.",
    essayTasks: [
      "Jelaskan keuntungan dan kerugian dari model bisnis dropship bagi seorang pelajar yang ingin mulai berbisnis.",
      "Bagaimana etika berbisnis online yang baik agar pelanggan percaya dan tidak merasa tertipu?"
    ]
  }
];
