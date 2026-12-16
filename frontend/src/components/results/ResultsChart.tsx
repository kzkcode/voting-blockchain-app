"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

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
    <div className="bg-white rounded-3xl p-4 sm:p-8">
      <h2 className="text-xl sm:text-2xl font-bold mb-6">
        Vote Distribution
      </h2>

      {data.length === 0 ? (
        <p className="py-12 text-center text-slate-500">
          No voting results available yet.
        </p>
      ) : (
        <div className="w-full h-[320px] sm:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="votes"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius="65%"
                label
              >
                {data.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
