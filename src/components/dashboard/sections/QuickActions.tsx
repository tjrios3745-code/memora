type Props = {
  onNewMemory: () => void;
};

export default function QuickActions({
  onNewMemory,
}: Props) {
  return (
    <div className="mb-8 flex justify-end">

      <button
        onClick={onNewMemory}
        className="rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-700"
      >
        + Nova memória
      </button>

    </div>
  );
}