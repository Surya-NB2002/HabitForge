import { Card } from "../../components/ui/Card";

type StreakStatsProps = {
  currentStreak: number;
  longestStreak: number;
  weeklyCompletionRate: number;
  monthlyCompletionRate: number;
};

export function StreakStats({
  currentStreak,
  longestStreak,
  weeklyCompletionRate,
  monthlyCompletionRate,
}: StreakStatsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <p className="text-sm text-text/70">Current Streak</p>
        <p className="text-2xl font-semibold">{currentStreak}</p>
      </Card>
      <Card>
        <p className="text-sm text-text/70">Longest Streak</p>
        <p className="text-2xl font-semibold">{longestStreak}</p>
      </Card>
      <Card>
        <p className="text-sm text-text/70">Weekly Completion</p>
        <p className="text-2xl font-semibold">{weeklyCompletionRate}%</p>
      </Card>
      <Card>
        <p className="text-sm text-text/70">Monthly Completion</p>
        <p className="text-2xl font-semibold">{monthlyCompletionRate}%</p>
      </Card>
    </div>
  );
}
