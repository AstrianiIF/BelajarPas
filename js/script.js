/* Quiz Questions */
const questions = [
  {
    q: "Saat mempelajari materi baru, hal yang paling membantumu adalah…",
    a: [
      ["Melihat diagram, gambar, atau warna yang merangkum materi", "visual"],
      ["Mendengarkan penjelasan atau berdiskusi", "auditori"],
      ["Mencoba langsung lewat praktik atau simulasi", "kinestetik"],
    ],
  },
  {
    q: "Ketika mengingat kembali pelajaran, kamu cenderung…",
    a: [
      ["Mengingat bentuk catatan atau letak informasi di halaman", "visual"],
      ["Mengingat suara penjelasan atau percakapan", "auditori"],
      ["Mengingat kegiatan atau langkah yang pernah dilakukan", "kinestetik"],
    ],
  },
  {
    q: "Untuk memahami instruksi tugas, kamu lebih suka…",
    a: [
      ["Membaca petunjuk tertulis atau melihat contoh gambar", "visual"],
      ["Mendengar instruksi dijelaskan langsung", "auditori"],
      ["Langsung mencoba sambil mengikuti arahan", "kinestetik"],
    ],
  },
  {
    q: "Saat belajar bersama teman, kamu paling menikmati…",
    a: [
      ["Membuat mind map atau catatan berwarna", "visual"],
      ["Saling menjelaskan dan bertanya jawab", "auditori"],
      ["Mengerjakan latihan atau proyek bersama", "kinestetik"],
    ],
  },
  {
    q: "Jika menemukan konsep yang sulit, langkah awalmu biasanya…",
    a: [
      ["Mencari infografik atau video dengan ilustrasi", "visual"],
      ["Mencari penjelasan audio atau bertanya kepada orang lain", "auditori"],
      ["Mencoba contoh soal atau eksperimen sederhana", "kinestetik"],
    ],
  },
  {
    q: "Catatan belajar yang paling menarik bagimu adalah…",
    a: [
      ["Ringkasan dengan bagan, simbol, dan warna", "visual"],
      ["Poin-poin yang bisa dibaca keras atau didiskusikan", "auditori"],
      ["Catatan langkah praktik dan contoh penerapan", "kinestetik"],
    ],
  },
  {
    q: "Ketika mempelajari keterampilan baru, kamu lebih memilih…",
    a: [
      ["Melihat demonstrasi atau panduan bergambar", "visual"],
      ["Mendengar penjelasan tahap demi tahap", "auditori"],
      ["Berlatih sendiri secara langsung", "kinestetik"],
    ],
  },
  {
    q: "Untuk mengulang materi sebelum ujian, kamu cenderung…",
    a: [
      ["Membaca rangkuman dan melihat peta konsep", "visual"],
      ["Menceritakan ulang materi atau belajar kelompok", "auditori"],
      ["Mengerjakan latihan dan simulasi soal", "kinestetik"],
    ],
  },
];

/* Quiz State */
let current = 0;
let answers = Array(questions.length).fill(null);

const $ = (id) => document.getElementById(id);

/* Navigation */
function show(id) {
  ["welcome", "quiz", "lead", "result"].forEach((x) => {
    $(x).classList.toggle("hidden", x !== id);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  current = 0;
  answers = Array(questions.length).fill(null);

  renderQuestion();
  show("quiz");
}

/* Render Questions */
function renderQuestion() {
  const item = questions[current];

  $("stepLabel").textContent =
    `Pertanyaan ${current + 1} dari ${questions.length}`;
  $("percent").textContent =
    `${Math.round(((current + 1) / questions.length) * 100)}%`;
  $("progress").style.width = `${((current + 1) / questions.length) * 100}%`;

  $("question").textContent = item.q;
  $("options").innerHTML = "";

  item.a.forEach(([label, value]) => {
    const b = document.createElement("button");

    b.type = "button";
    b.className = "option" + (answers[current] === value ? " selected" : "");
    b.textContent = label;

    b.onclick = () => {
      answers[current] = value;
      renderQuestion();
    };

    $("options").appendChild(b);
  });

  $("backBtn").disabled = current === 0;
  $("nextBtn").disabled = !answers[current];
  $("nextBtn").textContent =
    current === questions.length - 1 ? "Selesai" : "Berikutnya";
}

/* Quiz Controls */
function next() {
  if (!answers[current]) return;

  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    show("lead");
  }
}

function previous() {
  if (current > 0) {
    current--;
    renderQuestion();
  }
}

function backToQuiz() {
  show("quiz");
  renderQuestion();
}

/* Result Data & Calculation */
function showResult(e) {
  e.preventDefault();

  const counts = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  answers.forEach((a) => counts[a]++);

  const max = Math.max(...Object.values(counts));
  const winners = Object.keys(counts).filter((k) => counts[k] === max);

  const name = $("name").value.trim();
  $("hello").textContent = `Terima kasih sudah mengisi kuis, ${name}!`;

  const data = {
    visual: {
      title: "Kecenderungan Visual",
      icon: "👀",
      desc: "Pilihanmu paling banyak menunjukkan bahwa materi visual mungkin membantumu memahami informasi.",
      tips: [
        "Coba buat mind map, diagram, atau rangkuman bergambar.",
        "Gunakan warna untuk membedakan topik dan ide penting.",
        "Ubah informasi panjang menjadi tabel atau bagan sederhana.",
      ],
    },
    auditori: {
      title: "Kecenderungan Auditori",
      icon: "🎧",
      desc: "Pilihanmu paling banyak menunjukkan bahwa mendengar dan membicarakan materi mungkin terasa membantu.",
      tips: [
        "Coba jelaskan kembali materi dengan kata-katamu sendiri.",
        "Diskusikan topik bersama teman atau kelompok belajar.",
        "Baca ringkasan dengan suara pelan atau rekam penjelasanmu.",
      ],
    },
    kinestetik: {
      title: "Kecenderungan Kinestetik",
      icon: "🧩",
      desc: "Pilihanmu paling banyak menunjukkan bahwa mencoba dan mempraktikkan sesuatu mungkin terasa membantu.",
      tips: [
        "Pecah materi menjadi latihan-latihan kecil.",
        "Gunakan simulasi, eksperimen, atau contoh penerapan.",
        "Selingi sesi belajar dengan aktivitas praktik singkat.",
      ],
    },
  };

  /* Display Result */
  let chosen = winners[0];

  $("resultIcon").textContent = winners.length > 1 ? "✨" : data[chosen].icon;

  $("resultTitle").textContent =
    winners.length > 1
      ? "Kombinasi beberapa kecenderungan"
      : data[chosen].title;

  $("resultDesc").textContent =
    winners.length > 1
      ? `Skormu seimbang pada ${winners.join(" dan ")}. Kamu mungkin nyaman menggabungkan beberapa cara belajar.`
      : data[chosen].desc;

  /* Display Learning Tips */
  const tips = $("tips");
  tips.innerHTML = "";

  const tipList = winners.flatMap((k) => data[k].tips).slice(0, 4);

  tipList.forEach((t) => {
    const d = document.createElement("div");

    d.className = "tip";
    d.textContent = "• " + t;

    tips.appendChild(d);
  });

  show("result");
}

/* Restart Quiz */
function restart() {
  show("welcome");
}
