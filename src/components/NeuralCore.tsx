"use client";

export default function NeuralCore() {
  return (
    <div className="relative w-full h-[420px] flex items-center justify-center">

      {/* CENTRO */}
      <div className="z-10 w-28 h-28 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-2xl shadow-2xl">
        🧠
      </div>

      {/* LINHAS SVG */}
      <svg className="absolute w-full h-full">
        <line x1="50%" y1="50%" x2="25%" y2="20%" stroke="#c084fc" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="75%" y2="20%" stroke="#c084fc" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="25%" y2="80%" stroke="#c084fc" strokeWidth="2" />
        <line x1="50%" y1="50%" x2="75%" y2="80%" stroke="#c084fc" strokeWidth="2" />
      </svg>

      {/* NODES */}

      <div className="absolute top-10 left-[20%] bg-white p-3 rounded-xl shadow text-center">
        📸
        <p className="text-xs">Fotos</p>
      </div>

      <div className="absolute top-10 right-[20%] bg-white p-3 rounded-xl shadow text-center">
        📍
        <p className="text-xs">Locais</p>
      </div>

      <div className="absolute bottom-10 left-[20%] bg-white p-3 rounded-xl shadow text-center">
        📄
        <p className="text-xs">Docs</p>
      </div>

      <div className="absolute bottom-10 right-[20%] bg-white p-3 rounded-xl shadow text-center">
        🎤
        <p className="text-xs">Áudio</p>
      </div>

      {/* CARDS LATERAIS */}

      <div className="absolute left-10 top-1/2 -translate-y-1/2 bg-white p-4 rounded-xl shadow w-40">
        <p className="text-sm text-gray-500">Memórias</p>
        <p className="text-xl font-bold">0</p>
      </div>

      <div className="absolute right-10 top-1/2 -translate-y-1/2 bg-white p-4 rounded-xl shadow w-40">
        <p className="text-sm text-gray-500">Favoritas</p>
        <p className="text-xl font-bold">0</p>
      </div>

    </div>
  );
}