import React from 'react';

export default function ArabopolyApp() {
  const categories = [
    {
      name: "ISTIMA'",
      color: 'bg-green-500',
      icon: '👂',
      desc: 'Listening Skills',
    },
    {
      name: 'KALAM',
      color: 'bg-blue-500',
      icon: '💬',
      desc: 'Speaking Skills',
    },
    {
      name: "QIRO'AH",
      color: 'bg-yellow-400',
      icon: '📖',
      desc: 'Reading Skills',
    },
    {
      name: 'KITABAH',
      color: 'bg-red-500',
      icon: '✍️',
      desc: 'Writing Skills',
    },
  ];

  const questions = {
    "ISTIMA'": [
      'Dengarkan audio lalu sebutkan tempat yang disebutkan.',
      'Apa arti kalimat yang diperdengarkan?',
    ],
    KALAM: [
      'Perkenalkan diri menggunakan bahasa Arab.',
      'Jelaskan aktivitas harianmu dalam 3 kalimat.',
    ],
    "QIRO'AH": [
      'Bacalah teks lalu tentukan tokoh utama.',
      'Apa inti dari paragraf tersebut?',
    ],
    KITABAH: [
      'Tuliskan 3 kalimat tentang sekolahmu.',
      'Susun kata acak menjadi kalimat sempurna.',
    ],
  };

  const cards = [
    {
      type: "ISTIMA'",
      task: 'Dengarkan audio lalu jawab pertanyaan.',
      question: 'Ke mana Ahmad pergi?',
    },
    {
      type: 'KALAM',
      task: 'Perkenalkan dirimu dalam bahasa Arab.',
      question: 'Sebutkan nama dan hobimu.',
    },
    {
      type: "QIRO'AH",
      task: 'Baca teks berikut.',
      question: 'Apa isi teks tersebut?',
    },
    {
      type: 'KITABAH',
      task: 'Tulislah 3 kalimat tentang sekolahmu.',
      question: 'Gunakan kosakata sederhana.',
    },
  ];

  const [dice, setDice] = React.useState(1);
  const [position, setPosition] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [playerName, setPlayerName] = React.useState('');
  const [started, setStarted] = React.useState(false);
  const [currentQuestion, setCurrentQuestion] = React.useState('');
  const [currentType, setCurrentType] = React.useState('');
  const [showModal, setShowModal] = React.useState(false);
  const [isRolling, setIsRolling] = React.useState(false);

  const spaces = Array.from({ length: 16 }).map((_, idx) => {
    const types = ["ISTIMA'", 'KALAM', "QIRO'AH", 'KITABAH'];
    return types[idx % 4];
  });

  const getColor = (type) => {
    switch (type) {
      case "ISTIMA'":
        return 'bg-green-500';
      case 'KALAM':
        return 'bg-blue-500';
      case "QIRO'AH":
        return 'bg-yellow-400 text-gray-900';
      default:
        return 'bg-red-500';
    }
  };

  const rollDice = () => {
    setIsRolling(true);

    let rolling = 0;

    const interval = setInterval(() => {
      setDice(Math.floor(Math.random() * 6) + 1);
      rolling++;

      if (rolling > 10) {
        clearInterval(interval);

        const finalDice = Math.floor(Math.random() * 6) + 1;
        const nextPosition = (position + finalDice) % 16;

        setDice(finalDice);
        setPosition(nextPosition);
        setIsRolling(false);

        const type = spaces[nextPosition];
        const randomQuestion =
          questions[type][Math.floor(Math.random() * questions[type].length)];

        setCurrentType(type);
        setCurrentQuestion(randomQuestion);
        setShowModal(true);
      }
    }, 100);
  };

  const handleCorrect = () => {
    setScore(score + 10);
    setShowModal(false);
  };

  const handleWrong = () => {
    setScore(score - 5);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-amber-50 text-gray-800">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-amber-200">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#d4af37_1px,_transparent_1px)] bg-[length:24px_24px]" />

        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10 text-center">
          <h1 className="text-6xl md:text-7xl font-black tracking-wide text-slate-800">
            ARABOPOLY
          </h1>

          <p className="mt-4 text-xl md:text-2xl font-medium text-slate-700">
            Media Pembelajaran Bahasa Arab Berbasis 4 Maharah
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 rounded-2xl bg-slate-800 text-white text-lg shadow-lg hover:scale-105 transition">
              ▶ Mulai Bermain
            </button>

            <button className="px-8 py-4 rounded-2xl border-2 border-slate-800 text-slate-800 text-lg hover:bg-slate-100 transition">
              📘 Panduan
            </button>
          </div>
        </div>
      </section>

      {/* 4 MAHARAH */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">4 Maharah Bahasa Arab</h2>
          <p className="mt-3 text-gray-600 text-lg">
            Belajar bahasa Arab secara interaktif dan menyenangkan.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {categories.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:-translate-y-2 transition"
            >
              <div className={`${item.color} p-6 text-white text-center`}>
                <div className="text-5xl">{item.icon}</div>
                <h3 className="text-2xl font-bold mt-4">{item.name}</h3>
                <p className="mt-1 text-sm opacity-90">{item.desc}</p>
              </div>

              <div className="p-6 text-center">
                <button
                  className={`${item.color} text-white px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition`}
                >
                  Buka Kategori
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOARD GAME */}
      <section className="bg-white border-y border-amber-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Interactive Board Game</h2>
            <p className="mt-3 text-gray-600 text-lg">
              Simulasi permainan ARABOPOLY berbasis web.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {spaces.map((type, idx) => (
                    <div
                      key={idx}
                      className={`${getColor(type)} aspect-square rounded-2xl shadow-lg flex flex-col items-center justify-center text-white text-xl font-bold relative transition ${
                        position === idx ? 'ring-8 ring-slate-800 scale-105' : ''
                      }`}
                    >
                      <span>{idx + 1}</span>
                      <span className="text-xs mt-2">{type}</span>

                      {position === idx && (
                        <div className="absolute bottom-2 text-xs bg-white text-slate-800 px-2 py-1 rounded-lg font-bold">
                          PLAYER
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-center mt-12 gap-6">
                  <div className="bg-slate-800 text-white w-32 h-32 rounded-3xl flex items-center justify-center text-6xl font-black shadow-2xl animate-pulse">
                    {dice}
                  </div>

                  {!started ? (
                    <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md border border-amber-200">
                      <h3 className="text-2xl font-bold text-center mb-4">
                        Mulai Permainan
                      </h3>

                      <input
                        type="text"
                        placeholder="Masukkan nama pemain"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-slate-800"
                      />

                      <button
                        onClick={() => setStarted(true)}
                        className="mt-5 w-full bg-slate-800 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
                      >
                        ▶ Start Game
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="bg-white rounded-2xl shadow-lg px-8 py-5 border border-amber-200 text-center">
                        <p className="text-gray-500 text-sm">Pemain</p>
                        <h3 className="text-2xl font-black text-slate-800">
                          {playerName}
                        </h3>
                      </div>

                      <button
                        onClick={rollDice}
                        disabled={isRolling}
                        className={`px-8 py-4 rounded-2xl text-xl shadow-lg transition text-white ${
                          isRolling
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-slate-800 hover:scale-105'
                        }`}
                      >
                        {isRolling ? '🎲 Mengocok Dadu...' : '🎲 Lempar Dadu'}
                      </button>

                      <div className="grid md:grid-cols-2 gap-6 w-full max-w-2xl">
                        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-5 text-center shadow-sm">
                          <p className="text-lg font-semibold text-slate-700">
                            Posisi Pemain
                          </p>
                          <p className="text-4xl font-black text-slate-800 mt-1">
                            {position + 1}
                          </p>
                        </div>

                        <div className="bg-green-50 border border-green-200 rounded-2xl px-6 py-5 text-center shadow-sm">
                          <p className="text-lg font-semibold text-slate-700">
                            Total Skor
                          </p>
                          <p className="text-4xl font-black text-green-600 mt-1">
                            {score}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {showModal && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
                    <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
                      <div className={`${getColor(currentType)} p-5 text-center text-white`}>
                        <h3 className="text-3xl font-black">{currentType}</h3>
                        <p className="mt-1 text-sm opacity-90">
                          Soal Interaktif Bahasa Arab
                        </p>
                      </div>

                      <div className="p-8">
                        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-lg leading-relaxed">
                          {currentQuestion}
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                          <button
                            onClick={handleCorrect}
                            className="bg-green-500 text-white py-4 rounded-2xl font-bold hover:scale-105 transition"
                          >
                            ✅ Benar (+10)
                          </button>

                          <button
                            onClick={handleWrong}
                            className="bg-red-500 text-white py-4 rounded-2xl font-bold hover:scale-105 transition"
                          >
                            ❌ Salah (-5)
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
        </div>
      </section>

      {/* SAMPLE CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Contoh Kartu Aktivitas</h2>
          <p className="mt-3 text-gray-600 text-lg">
            Latihan interaktif untuk setiap maharah.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
            >
              <div
                className={`p-5 text-white font-bold text-center ${
                  card.type === "ISTIMA'"
                    ? 'bg-green-500'
                    : card.type === 'KALAM'
                    ? 'bg-blue-500'
                    : card.type === "QIRO'AH"
                    ? 'bg-yellow-400 text-gray-900'
                    : 'bg-red-500'
                }`}
              >
                {card.type}
              </div>

              <div className="p-6 space-y-4">
                <p className="font-semibold">{card.task}</p>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm">
                  {card.question}
                </div>

                <button className="w-full bg-slate-800 text-white py-3 rounded-xl hover:opacity-90 transition">
                  Jawab
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SCORE SECTION */}
      <section className="bg-slate-800 text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">Sistem Penilaian</h2>

          <div className="grid md:grid-cols-4 gap-6 mt-10">
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
              <div className="text-4xl font-black">+10</div>
              <p className="mt-2">Jawaban Benar</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
              <div className="text-4xl font-black">+15</div>
              <p className="mt-2">Performa Sangat Baik</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
              <div className="text-4xl font-black">-5</div>
              <p className="mt-2">Jawaban Salah</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur">
              <div className="text-4xl font-black">+20</div>
              <p className="mt-2">Bonus Finish</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-amber-100 py-8 text-center text-gray-700">
        <p className="font-semibold text-lg">
          ARABOPOLY © 2026 – Media Pembelajaran Bahasa Arab Interaktif
        </p>
        <p className="mt-2 text-sm">
          Designed for classroom learning, educational research, and interactive Arabic practice.
        </p>
      </footer>
    </div>
  );
}
