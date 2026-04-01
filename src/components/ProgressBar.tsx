export default function ProgressBar({
  progress,
  size = "default",
}: {
  progress: number;
  size?: "small" | "default" | "large";
}) {
  const heights = { small: "h-2", default: "h-4", large: "h-6" };
  const height = heights[size];

  const getColor = (p: number) => {
    if (p >= 100) return "bg-green-500";
    if (p >= 60) return "bg-rust";
    if (p >= 30) return "bg-amber";
    return "bg-safety-yellow";
  };

  return (
    <div className="w-full">
      <div
        className={`w-full ${height} bg-charcoal-lighter rounded-sm border border-charcoal-lighter overflow-hidden`}
      >
        <div
          className={`${height} ${getColor(progress)} transition-all duration-500 ease-out`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      {size !== "small" && (
        <div className="flex justify-between mt-1">
          <span className="text-xs text-concrete-light font-heading">
            Progress
          </span>
          <span className="text-xs text-concrete-light font-heading font-bold">
            {progress}%
          </span>
        </div>
      )}
    </div>
  );
}
