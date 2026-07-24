"use client";

import { useState } from "react";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  async function sendMessage() {
    const res = await fetch("/api/ai/chat", {
      method: "POST",
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setResponse(data.reply);
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h2 className="font-bold mb-2">🧠 Memora IA</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border p-2 rounded mb-2"
        placeholder="Pergunte algo..."
      />

      <button
        onClick={sendMessage}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Perguntar
      </button>

      {response && (
        <div className="mt-4 p-3 bg-gray-100 rounded">
          {response}
        </div>
      )}
    </div>
  );
}