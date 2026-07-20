"use client";

import {
  FileAudio,
  FileImage,
  FileText,
  LoaderCircle,
  Paperclip,
  Trash2,
  UploadCloud,
} from "lucide-react";

import {
  type ChangeEvent,
  useRef,
  useState,
} from "react";

type PendingFile = {
  id: string;
  file: File;
  status: "ready" | "uploading" | "completed" | "error";
  error?: string;
};

type FileUploaderProps = {
  disabled?: boolean;
  maxFiles?: number;
  maxFileSizeMb?: number;
  onFilesChange?: (files: File[]) => void;
};

const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "text/plain",
  "text/markdown",
  "image/jpeg",
  "image/png",
  "image/webp",
  "audio/mpeg",
  "audio/wav",
  "audio/ogg",
  "audio/mp4",
  "video/mp4",
  "video/quicktime",
];

export default function FileUploader({
  disabled = false,
  maxFiles = 5,
  maxFileSizeMb = 20,
  onFilesChange,
}: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(
    null
  );

  const [files, setFiles] = useState<PendingFile[]>(
    []
  );

  const [dragging, setDragging] = useState(false);
  const [errorMessage, setErrorMessage] =
    useState("");

  function openFilePicker(): void {
    if (disabled) {
      return;
    }

    inputRef.current?.click();
  }

  function handleInputChange(
    event: ChangeEvent<HTMLInputElement>
  ): void {
    const selectedFiles = Array.from(
      event.target.files ?? []
    );

    addFiles(selectedFiles);

    event.target.value = "";
  }

  function addFiles(selectedFiles: File[]): void {
    setErrorMessage("");

    if (files.length + selectedFiles.length > maxFiles) {
      setErrorMessage(
        `Você pode anexar no máximo ${maxFiles} arquivos por memória.`
      );
      return;
    }

    const maxBytes =
      maxFileSizeMb * 1024 * 1024;

    for (const file of selectedFiles) {
      if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
        setErrorMessage(
          `O arquivo “${file.name}” possui um formato não permitido.`
        );
        return;
      }

      if (file.size > maxBytes) {
        setErrorMessage(
          `O arquivo “${file.name}” ultrapassa o limite de ${maxFileSizeMb} MB.`
        );
        return;
      }
    }

    const newFiles: PendingFile[] =
      selectedFiles.map((file) => ({
        id: crypto.randomUUID(),
        file,
        status: "ready",
      }));

    const updatedFiles = [...files, ...newFiles];

    setFiles(updatedFiles);

    onFilesChange?.(
      updatedFiles.map((item) => item.file)
    );
  }

  function removeFile(id: string): void {
    const updatedFiles = files.filter(
      (item) => item.id !== id
    );

    setFiles(updatedFiles);

    onFilesChange?.(
      updatedFiles.map((item) => item.file)
    );
  }

  function handleDrop(
    event: React.DragEvent<HTMLDivElement>
  ): void {
    event.preventDefault();

    if (disabled) {
      return;
    }

    setDragging(false);

    const droppedFiles = Array.from(
      event.dataTransfer.files
    );

    addFiles(droppedFiles);
  }

  return (
    <section className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        disabled={disabled}
        accept={ACCEPTED_FILE_TYPES.join(",")}
        onChange={handleInputChange}
      />

      <div
        role="button"
        tabIndex={0}
        onClick={openFilePicker}
        onKeyDown={(event) => {
          if (
            event.key === "Enter" ||
            event.key === " "
          ) {
            openFilePicker();
          }
        }}
        onDragEnter={(event) => {
          event.preventDefault();

          if (!disabled) {
            setDragging(true);
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragging(false);
        }}
        onDrop={handleDrop}
        className={`cursor-pointer rounded-2xl border border-dashed p-6 text-center transition ${
          dragging
            ? "border-blue-500 bg-blue-500/10"
            : "border-slate-700 bg-slate-950/60 hover:border-blue-500/50 hover:bg-slate-900"
        } ${
          disabled
            ? "cursor-not-allowed opacity-50"
            : ""
        }`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
          <UploadCloud size={24} />
        </div>

        <h3 className="mt-4 font-semibold text-white">
          Arraste arquivos aqui
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          ou clique para selecionar documentos, imagens,
          áudios e vídeos
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300">
          <Paperclip size={17} />
          Selecionar arquivos
        </div>

        <p className="mt-4 text-xs text-slate-600">
          Até {maxFiles} arquivos, com no máximo{" "}
          {maxFileSizeMb} MB cada.
        </p>
      </div>

      {errorMessage && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {errorMessage}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-3">
          {files.map((item) => (
            <FileRow
              key={item.id}
              item={item}
              disabled={disabled}
              onRemove={() =>
                removeFile(item.id)
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

function FileRow({
  item,
  disabled,
  onRemove,
}: {
  item: PendingFile;
  disabled: boolean;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
        <FileTypeIcon file={item.file} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-white">
          {item.file.name}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {formatFileSize(item.file.size)}
        </p>
      </div>

      {item.status === "uploading" && (
        <LoaderCircle
          size={18}
          className="animate-spin text-blue-400"
        />
      )}

      <button
        type="button"
        onClick={onRemove}
        disabled={disabled}
        aria-label={`Remover ${item.file.name}`}
        className="rounded-xl p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

function FileTypeIcon({
  file,
}: {
  file: File;
}) {
  if (file.type.startsWith("image/")) {
    return <FileImage size={20} />;
  }

  if (
    file.type.startsWith("audio/") ||
    file.type.startsWith("video/")
  ) {
    return <FileAudio size={20} />;
  }

  return <FileText size={20} />;
}

function formatFileSize(size: number): string {
  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(
    size /
    (1024 * 1024)
  ).toFixed(1)} MB`;
}