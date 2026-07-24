"use client";

import { useRef } from "react";
import { UploadCloud, Trash2 } from "lucide-react";

type Props = {
  files: File[];
  setFiles: (files: File[]) => void;
};

export default function FileUploader({
  files,
  setFiles,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files || []);
    setFiles([...files, ...selected]);
  }

  function removeFile(index: number) {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
  }

  return (
    <div className="space-y-3">

      {/* BOTÃO */}
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-xl border border-dashed p-6 text-center hover:bg-zinc-100 dark:hover:bg-zinc-800"
      >
        <UploadCloud className="mx-auto mb-2" />
        <p className="text-sm">Clique para anexar arquivos</p>
      </div>

      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        onChange={handleSelect}
      />

      {/* LISTA */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border p-2 text-sm"
            >
              <span className="truncate">{file.name}</span>

              <button onClick={() => removeFile(index)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}