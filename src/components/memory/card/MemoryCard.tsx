"use client";

export default function MemoryCard({ memory }: any) {
  function renderArquivo() {
    if (!memory.arquivo_url) return null;

    const url = memory.arquivo_url;

    // IMAGEM
    if (url.match(/\.(jpeg|jpg|png|gif|webp)$/i)) {
      return (
        <img
          src={url}
          className="mt-3 rounded-xl max-h-[200px] object-cover"
        />
      );
    }

    // ÁUDIO
    if (url.match(/\.(mp3|wav|ogg)$/i)) {
      return (
        <audio controls className="mt-3 w-full">
          <source src={url} />
        </audio>
      );
    }

    // VÍDEO
    if (url.match(/\.(mp4|webm)$/i)) {
      return (
        <video controls className="mt-3 rounded-xl max-h-[250px]">
          <source src={url} />
        </video>
      );
    }

    // PDF ou outros
    return (
      <a
        href={url}
        target="_blank"
        className="block mt-3 text-blue-600 underline"
      >
        📄 Abrir arquivo
      </a>
    );
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow mb-4">

      {/* TÍTULO */}
      <h2 className="text-lg font-bold">{memory.title}</h2>

      {/* CONTEÚDO */}
      <p className="text-gray-600 mt-1">{memory.content}</p>

      {/* TAGS */}
      {memory.tags && memory.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {memory.tags.map((tag: string) => (
            <span
              key={tag}
              className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* ARQUIVO */}
      {renderArquivo()}

      {/* AÇÕES */}
      <div className="flex gap-4 mt-4 text-sm text-gray-600">

        <button className="hover:text-yellow-500">
          ⭐ Favoritar
        </button>

        <button className="hover:text-blue-500">
          ✏️ Editar
        </button>

        <button className="hover:text-red-500">
          🗑 Excluir
        </button>

      </div>

    </div>
  );
}