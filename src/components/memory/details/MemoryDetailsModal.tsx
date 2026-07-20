"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Archive,
  CalendarDays,
  Download,
  ExternalLink,
  FileAudio,
  FileImage,
  FileText,
  FileVideo,
  LoaderCircle,
  Pencil,
  Star,
  Trash2,
  X,
} from "lucide-react";

import {
  deleteFile,
  getFiles,
  getSignedUrl,
} from "@/services/fileService";

import type { Memory } from "@/types/memory";
import type { MemoryFile } from "@/types/memoryFile";

type MemoryDetailsModalProps = {
  open: boolean;
  memory: Memory | null;
  onClose: () => void;
  onEdit?: () => void;
  onFavorite?: () => Promise<void> | void;
  onArchive?: () => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  onOpened?: (
    memory: Memory
  ) => Promise<void> | void;
};

export default function MemoryDetailsModal({
  open,
  memory,
  onClose,
  onEdit,
  onFavorite,
  onArchive,
  onDelete,
  onOpened,
}: MemoryDetailsModalProps) {
  const [files, setFiles] = useState<
    MemoryFile[]
  >([]);

  const [loadingFiles, setLoadingFiles] =
    useState(false);

  const [fileError, setFileError] =
    useState("");

  const [deletingFileId, setDeletingFileId] =
    useState<string | null>(null);

useEffect(() => {
  if (!open || !memory) {
    setFiles([]);
    setFileError("");
    return;
  }

  const currentMemory: Memory = memory;

  let cancelled = false;

  async function loadMemory(): Promise<void> {
    try {
      setLoadingFiles(true);
      setFileError("");

      await onOpened?.(currentMemory);

      const memoryFiles = await getFiles(
        currentMemory.id
      );

      if (!cancelled) {
        setFiles(memoryFiles);
      }
    } catch (error) {
      console.error(
        "Erro ao carregar detalhes:",
        error
      );

      if (!cancelled) {
        setFileError(
          "Não foi possível carregar os anexos."
        );
      }
    } finally {
      if (!cancelled) {
        setLoadingFiles(false);
      }
    }
  }

  void loadMemory();

  const previousOverflow =
    document.body.style.overflow;

  document.body.style.overflow = "hidden";

  function handleKeyDown(
    event: KeyboardEvent
  ): void {
    if (event.key === "Escape") {
      onClose();
    }
  }

  window.addEventListener(
    "keydown",
    handleKeyDown
  );

  return () => {
    cancelled = true;

    document.body.style.overflow =
      previousOverflow;

    window.removeEventListener(
      "keydown",
      handleKeyDown
    );
  };
}, [
  open,
  memory,
  onClose,
  onOpened,
]);

  if (!open || !memory) {
    return null;
  }

  async function handleOpenFile(
    file: MemoryFile
  ): Promise<void> {
    try {
      const url = await getSignedUrl(
        file.bucket,
        file.storage_path
      );

      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );
    } catch (error) {
      console.error(
        "Erro ao abrir arquivo:",
        error
      );

      window.alert(
        "Não foi possível abrir o arquivo."
      );
    }
  }

  async function handleDownloadFile(
    file: MemoryFile
  ): Promise<void> {
    try {
      const url = await getSignedUrl(
        file.bucket,
        file.storage_path
      );

      const anchor =
        document.createElement("a");

      anchor.href = url;
      anchor.download = file.original_name;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } catch (error) {
      console.error(
        "Erro ao baixar arquivo:",
        error
      );

      window.alert(
        "Não foi possível baixar o arquivo."
      );
    }
  }

  async function handleDeleteFile(
    file: MemoryFile
  ): Promise<void> {
    const confirmed = window.confirm(
      `Excluir o arquivo “${file.original_name}”?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingFileId(file.id);

      await deleteFile(
        file.bucket,
        file.storage_path,
        file.id
      );

      setFiles((current) =>
        current.filter(
          (item) => item.id !== file.id
        )
      );
    } catch (error) {
      console.error(
        "Erro ao excluir arquivo:",
        error
      );

      window.alert(
        "Não foi possível excluir o arquivo."
      );
    } finally {
      setDeletingFileId(null);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-details-title"
        className="max-h-[96dvh] w-full overflow-y-auto rounded-t-3xl border shadow-2xl sm:max-w-4xl sm:rounded-3xl"
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
          color: "var(--foreground)",
        }}
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <header
          className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b px-5 py-5 backdrop-blur-xl sm:px-8 sm:py-6"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--background-card) 94%, transparent)",
            borderColor: "var(--border)",
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {memory.category && (
                <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-500">
                  {memory.category}
                </span>
              )}

              {memory.favorite && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500">
                  <Star
                    size={13}
                    className="fill-amber-500"
                  />
                  Favorita
                </span>
              )}
            </div>

            <h2
              id="memory-details-title"
              className="mt-3 break-words text-2xl font-bold sm:text-3xl"
            >
              {memory.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition hover:bg-black/5 dark:hover:bg-white/5"
            style={{
              borderColor: "var(--border)",
              color:
                "var(--foreground-muted)",
            }}
          >
            <X size={20} />
          </button>
        </header>

        <div className="space-y-7 px-5 py-6 sm:px-8 sm:py-8">
          {memory.tags &&
            memory.tags.length > 0 && (
              <section>
                <SectionTitle>
                  Tags
                </SectionTitle>

                <div className="mt-3 flex flex-wrap gap-2">
                  {memory.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-xs"
                      style={{
                        backgroundColor:
                          "var(--background-secondary)",
                        borderColor:
                          "var(--border)",
                        color:
                          "var(--foreground-muted)",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

          {memory.summary && (
            <ContentSection
              title="Resumo"
              content={memory.summary}
            />
          )}

          <ContentSection
            title="Conteúdo"
            content={
              memory.content ||
              "Nenhum conteúdo detalhado foi adicionado."
            }
          />

          <section>
            <div className="flex items-center justify-between gap-4">
              <SectionTitle>
                Arquivos
              </SectionTitle>

              <span
                className="text-xs"
                style={{
                  color:
                    "var(--foreground-muted)",
                }}
              >
                {files.length}{" "}
                {files.length === 1
                  ? "arquivo"
                  : "arquivos"}
              </span>
            </div>

            {loadingFiles ? (
              <div
                className="mt-4 flex items-center justify-center gap-3 rounded-2xl border p-8"
                style={{
                  borderColor:
                    "var(--border)",
                  backgroundColor:
                    "var(--background-secondary)",
                  color:
                    "var(--foreground-muted)",
                }}
              >
                <LoaderCircle
                  size={20}
                  className="animate-spin"
                />

                Carregando arquivos...
              </div>
            ) : fileError ? (
              <div className="mt-4 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500">
                {fileError}
              </div>
            ) : files.length === 0 ? (
              <div
                className="mt-4 rounded-2xl border p-6 text-center text-sm"
                style={{
                  borderColor:
                    "var(--border)",
                  backgroundColor:
                    "var(--background-secondary)",
                  color:
                    "var(--foreground-muted)",
                }}
              >
                Esta memória não possui arquivos.
              </div>
            ) : (
              <div className="mt-4 grid gap-3">
                {files.map((file) => (
                  <FileItem
                    key={file.id}
                    file={file}
                    deleting={
                      deletingFileId === file.id
                    }
                    onOpen={() =>
                      void handleOpenFile(file)
                    }
                    onDownload={() =>
                      void handleDownloadFile(
                        file
                      )
                    }
                    onDelete={() =>
                      void handleDeleteFile(file)
                    }
                  />
                ))}
              </div>
            )}
          </section>

          <section
            className="grid gap-3 rounded-2xl border p-4 sm:grid-cols-3"
            style={{
              borderColor: "var(--border)",
              backgroundColor:
                "var(--background-secondary)",
            }}
          >
            <DateItem
              label="Criada"
              value={memory.created_at}
            />

            <DateItem
              label="Atualizada"
              value={memory.updated_at}
            />

            <DateItem
              label="Última abertura"
              value={memory.last_opened}
            />
          </section>
        </div>

        <footer
          className="sticky bottom-0 z-20 flex flex-col-reverse gap-3 border-t px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-8"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--background-card) 94%, transparent)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex flex-wrap gap-2">
            {onFavorite && (
              <FooterButton
                onClick={() =>
                  void onFavorite()
                }
                label={
                  memory.favorite
                    ? "Desfavoritar"
                    : "Favoritar"
                }
              >
                <Star
                  size={17}
                  className={
                    memory.favorite
                      ? "fill-amber-500 text-amber-500"
                      : ""
                  }
                />
              </FooterButton>
            )}

            {onArchive && (
              <FooterButton
                onClick={() =>
                  void onArchive()
                }
                label="Arquivar"
              >
                <Archive size={17} />
              </FooterButton>
            )}

            {onDelete && (
              <FooterButton
                onClick={() =>
                  void onDelete()
                }
                label="Excluir"
                danger
              >
                <Trash2 size={17} />
              </FooterButton>
            )}
          </div>

          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <Pencil size={17} />
              Editar memória
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}

function ContentSection({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <section>
      <SectionTitle>{title}</SectionTitle>

      <div
        className="mt-3 whitespace-pre-wrap break-words rounded-2xl border p-4 text-sm leading-7 sm:p-5"
        style={{
          borderColor: "var(--border)",
          backgroundColor:
            "var(--background-secondary)",
          color: "var(--foreground-muted)",
        }}
      >
        {content}
      </div>
    </section>
  );
}

function SectionTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h3 className="text-base font-bold">
      {children}
    </h3>
  );
}

function FileItem({
  file,
  deleting,
  onOpen,
  onDownload,
  onDelete,
}: {
  file: MemoryFile;
  deleting: boolean;
  onOpen: () => void;
  onDownload: () => void;
  onDelete: () => void;
}) {
  return (
    <article
      className="flex items-center gap-3 rounded-2xl border p-3 sm:p-4"
      style={{
        borderColor: "var(--border)",
        backgroundColor:
          "var(--background-secondary)",
      }}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
        <FileIcon
          mimeType={file.mime_type ?? ""}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">
          {file.original_name}
        </p>

        <p
          className="mt-1 text-xs"
          style={{
            color:
              "var(--foreground-muted)",
          }}
        >
          {formatFileSize(file.file_size)}
        </p>
      </div>

      <div className="flex shrink-0 gap-1">
        <FileAction
          label="Abrir arquivo"
          onClick={onOpen}
        >
          <ExternalLink size={17} />
        </FileAction>

        <FileAction
          label="Baixar arquivo"
          onClick={onDownload}
        >
          <Download size={17} />
        </FileAction>

        <FileAction
          label="Excluir arquivo"
          onClick={onDelete}
          disabled={deleting}
          danger
        >
          {deleting ? (
            <LoaderCircle
              size={17}
              className="animate-spin"
            />
          ) : (
            <Trash2 size={17} />
          )}
        </FileAction>
      </div>
    </article>
  );
}

function FileAction({
  label,
  onClick,
  children,
  disabled = false,
  danger = false,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition disabled:opacity-50 ${
        danger
          ? "text-red-500 hover:bg-red-500/10"
          : "hover:bg-violet-500/10 hover:text-violet-500"
      }`}
      style={{
        borderColor: "var(--border)",
        color: danger
          ? undefined
          : "var(--foreground-muted)",
      }}
    >
      {children}
    </button>
  );
}

function FooterButton({
  onClick,
  label,
  children,
  danger = false,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
        danger
          ? "text-red-500 hover:bg-red-500/10"
          : "hover:bg-violet-500/10 hover:text-violet-500"
      }`}
      style={{
        borderColor: "var(--border)",
        color: danger
          ? undefined
          : "var(--foreground-muted)",
      }}
    >
      {children}
      {label}
    </button>
  );
}

function DateItem({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div>
      <div
        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
        style={{
          color: "var(--foreground-muted)",
        }}
      >
        <CalendarDays size={14} />
        {label}
      </div>

      <p className="mt-2 text-sm font-medium">
        {formatDate(value)}
      </p>
    </div>
  );
}

function FileIcon({
  mimeType,
}: {
  mimeType?: string | null;
}) {
  const type = mimeType ?? "";

  if (type.startsWith("image/")) {
    return <FileImage size={20} />;
  }

  if (type.startsWith("audio/")) {
    return <FileAudio size={20} />;
  }

  if (type.startsWith("video/")) {
    return <FileVideo size={20} />;
  }

  return <FileText size={20} />;
}

function formatDate(
  value?: string | null
): string {
  if (!value) {
    return "Não registrada";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Data indisponível";
  }

  return new Intl.DateTimeFormat(
    "pt-BR",
    {
      dateStyle: "short",
      timeStyle: "short",
    }
  ).format(date);
}

function formatFileSize(
  size?: number | null
): string {
  if (size === null || size === undefined) {
    return "Tamanho não informado";
  }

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