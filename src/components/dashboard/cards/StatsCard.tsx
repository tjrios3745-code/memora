type StatsCardProps = {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color?: string;
};

export default function StatsCard({
  title,
  value,
  icon,
  color = "bg-zinc-900",
}: StatsCardProps) {
  return (
    <div
      className={`${color} rounded-2xl border border-zinc-800 p-6 transition hover:border-blue-500 hover:shadow-lg`}
    >
      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-zinc-400">
            {title}
          </p>

          <h2 className="mt-2 text-4xl font-bold">
            {value}
          </h2>

        </div>

        <div className="text-blue-500">
          {icon}
        </div>

      </div>
    </div>
  );
}