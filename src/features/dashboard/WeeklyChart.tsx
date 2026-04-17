import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "../../components/ui/Card";

type WeeklyChartProps = {
  data: Array<{ date: string; completed: number }>;
};

export function WeeklyChart({ data }: WeeklyChartProps) {
  return (
    <Card className="h-full">
      <h3 className="mb-4 text-base font-semibold">Weekly Completion</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="date" stroke="var(--color-muted)" tickLine={false} axisLine={false} />
            <YAxis
              stroke="var(--color-muted)"
              allowDecimals={false}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(99, 102, 241, 0.12)" }} />
            <Legend />
            <Bar dataKey="completed" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

type ChartTooltipProps = {
  active?: boolean;
  payload?: Array<{ value?: number | string }>;
  label?: string;
};

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 shadow-md">
      <p className="text-xs font-medium text-text">{label}</p>
      <p className="text-sm text-text">
        Completed: <span className="font-semibold">{String(payload[0]?.value ?? 0)}</span>
      </p>
    </div>
  );
}
