"use client";

export default function FilePreviewModal({ file, onClose }: any) {
  if (!file) return null;

  const url = file.arquivo_url;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

      <div className="bg-white p-4 rounded-2xl max-w-3xl w-full relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-black text-xl"
        >
          ✕
        </button>

        {/* PREVIEW */}
        {url?.match(/\.(jpg|jpeg|png|gif)$/) && (
          <img src={url} className="w-full rounded-lg" />
        )}

        {url?.match(/\.(mp4|webm)$/) && (
          <video controls className="w-full rounded-lg">
            <source src={url} />
          </video>
        )}

        {url?.match(/\.(mp3|wav|ogg)$/) && (
          <audio controls className="w-full">
            <source src={url} />
          </audio>
        )}

        {!url && <p>Sem arquivo</p>}

      </div>
    </div>
  );
}