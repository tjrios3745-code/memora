"use client";

import { useState, useEffect } from "react";

export default function EditMemoryModal({
  open,
  onClose,
  onSave,
  memory,
}: any) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (memory) {
      setTitle(memory.title);
      setSummary(memory.summary);
      setContent(memory.content);
    }
  }, [memory]);

  if (!open) return null;

  return (
    <div style={overlay} onClick={onClose}>
      <div style={modal} onClick={(e) => e.stopPropagation()}>
        <h2>Editar memória</h2>

        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <input value={summary} onChange={(e) => setSummary(e.target.value)} />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />

        <button
          onClick={() =>
            onSave({ ...memory, title, summary, content })
          }
        >
          Salvar
        </button>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed" as const,
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modal = {
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  width: 400,
};