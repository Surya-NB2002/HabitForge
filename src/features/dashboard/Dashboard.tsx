import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";
import { useAppSelector } from "../../hooks/store";
import { useHabitStats } from "../../hooks/useHabitStats";
import { StreakStats } from "./StreakStats";
import { WeeklyChart } from "./WeeklyChart";
import { Card } from "../../components/ui/Card";

export function Dashboard() {
  const habits = useAppSelector((state) => state.habits.items);
  const stats = useHabitStats(habits);

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <StreakStats
        currentStreak={stats.currentStreak}
        longestStreak={stats.longestStreak}
        weeklyCompletionRate={stats.weeklyCompletionRate}
        monthlyCompletionRate={stats.monthlyCompletionRate}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="h-full">
          <h3 className="mb-4 text-base font-semibold">Completion Rate Gauge</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                innerRadius="55%"
                outerRadius="90%"
                data={[{ name: "Weekly", value: stats.weeklyCompletionRate }]}
                startAngle={180}
                endAngle={0}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" cornerRadius={10} fill="var(--color-primary)" />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-sm text-text/80">{stats.weeklyCompletionRate}% this week</p>
        </Card>
        <WeeklyChart data={stats.weeklyBarData} />
      </div>
    </section>
  );
}
