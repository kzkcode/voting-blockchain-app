import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export type ResultItem = {
  name: string;
  votes: number;
};

type Props = {
  data: ResultItem[];
};

const COLORS = [
  "#3772FF",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#FF6384",
  "#8B5CF6",
  "#14B8A6",
  "#F97316",
  "#EC4899",
  "#6366F1",
  "#22C55E",
  "#EAB308",
];

export default function ResultsChart({ data }: Props) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold mb-6">
        Vote Distribution
      </h2>

      <div className="flex justify-center">
        <PieChart width={500} height={400}>
          <Pie
            data={data}
            dataKey="votes"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={140}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}