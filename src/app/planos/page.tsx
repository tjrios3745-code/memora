"use client";

export default function PlanosPage() {
  async function assinar() {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
    });

    const data = await res.json();
    window.location.href = data.url;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-10">

      <h1 className="text-4xl font-bold mb-4">
        Escolha seu plano
      </h1>

      <p className="text-gray-600 mb-10">
        Desbloqueie o poder do Memora AI
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        {/* FREE */}
        <div className="bg-white p-6 rounded-2xl shadow w-[300px]">

          <h2 className="text-xl font-bold mb-2">Free</h2>

          <p className="text-gray-500 mb-4">
            Ideal para começar
          </p>

          <h3 className="text-3xl font-bold mb-4">
            R$0
          </h3>

          <ul className="text-sm space-y-2 mb-6">
            <li>✔ Até 5 memórias</li>
            <li>✔ Sem IA</li>
            <li>✔ Sem upload</li>
          </ul>

          <button className="w-full bg-gray-200 py-2 rounded-xl">
            Plano atual
          </button>
        </div>

        {/* PRO */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-2xl shadow w-[300px] scale-105">

          <h2 className="text-xl font-bold mb-2">PRO</h2>

          <p className="mb-4">
            Para quem quer evoluir
          </p>

          <h3 className="text-3xl font-bold mb-4">
            R$29/mês
          </h3>

          <ul className="text-sm space-y-2 mb-6">
            <li>✔ Memórias ilimitadas</li>
            <li>✔ Upload de arquivos</li>
            <li>✔ IA lendo PDF</li>
            <li>✔ Chat com suas memórias</li>
          </ul>

          <button
            onClick={assinar}
            className="w-full bg-white text-purple-600 py-2 rounded-xl font-bold"
          >
            🚀 Assinar PRO
          </button>
        </div>

      </div>
    </div>
  );
}