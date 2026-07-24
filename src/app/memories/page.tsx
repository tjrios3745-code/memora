"use client";

export default function DashboardPage() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Bom dia, NINJA.</h1>
      <p>Sua central pessoal para guardar, encontrar e conectar tudo o que importa.</p>

      <div style={{ marginTop: 20 }}>
        <div style={{ marginBottom: 10 }}>
          📦 0 memórias armazenadas
        </div>

        <div style={{ marginBottom: 10 }}>
          ⭐ 0 favoritas
        </div>
      </div>

      <button
        onClick={() => (window.location.href = "/memories")}
        style={{
          marginTop: 20,
          padding: 12,
          background: "#6C63FF",
          color: "#fff",
          borderRadius: 10,
        }}
      >
        Ir para memórias →
      </button>
    </div>
  );
}