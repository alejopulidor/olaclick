type Color = "blue" | "green" | "purple" | "red" | "yellow";

interface DataCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  color?: Color;
}

const DataCard = ({ icon, title, value, color = "purple" }: DataCardProps) => {
  const colorClasses: Record<Color, string> = {
    blue: "bg-blue-50 dark:bg-blue-900 text-blue-500 dark:text-blue-100",
    green: "bg-green-50 dark:bg-green-900 text-green-500 dark:text-green-100",
    purple:
      "bg-purple-50 dark:bg-purple-900 text-purple-500 dark:text-purple-100",
    red: "bg-red-50 dark:bg-red-900 text-red-500 dark:text-red-100",
    yellow:
      "bg-yellow-50 dark:bg-yellow-900 text-yellow-500 dark:text-yellow-100",
  };

  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-zinc-800 border-zinc-300 dark:border-zinc-600 flex gap-4 items-center ">
      <div
        className={`h-12 w-12 flex justify-center items-center rounded-lg ${colorClasses[color]}`}
      >
        {icon}
      </div>
      <div className="flex flex-col">
        <h2 className="font-bold text-sm text-zinc-600 dark:text-zinc-300">
          {title}
        </h2>
        <span className="text-3xl font-bold">{value}</span>
      </div>
    </div>
  );
};

export default DataCard;
