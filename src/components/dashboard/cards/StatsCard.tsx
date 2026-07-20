type StatsCardProps = {
  title: string;
  value: number | string;
  icon: React.ReactNode;
};

export default function StatsCard({
  title,
  value,
  icon,
}: StatsCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between">

        <div>

          <p
            className="text-sm"
            style={{
              color: "var(--muted)",
            }}
          >
            {title}
          </p>

          <h2
            className="mt-2 text-4xl font-bold"
            style={{
              color: "var(--foreground)",
            }}
          >
            {value}
          </h2>

        </div>

        <div
          style={{
            color: "var(--primary)",
          }}
        >
          {icon}
        </div>

      </div>
    </div>
  );
}