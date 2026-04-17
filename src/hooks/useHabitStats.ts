import { useMemo } from "react";
import { differenceInCalendarDays, parseISO, subDays } from "date-fns";
import type { Habit } from "../types";
import { getLastDays, getTodayISODate } from "../utils/dateUtils";

type StatsResult = {
  currentStreak: number;
  longestStreak: number;
  weeklyCompletionRate: number;
  monthlyCompletionRate: number;
  weeklyBarData: Array<{ date: string; completed: number }>;
};

export function useHabitStats(habits: Habit[]): StatsResult {
  return useMemo(() => {
    const today = getTodayISODate();
    const allDates = habits.flatMap((habit) => habit.completedDates);
    const uniqueSortedDates = Array.from(new Set(allDates)).sort();
    const dateSet = new Set(uniqueSortedDates);

    let currentStreak = 0;
    let streakCursor = parseISO(`${today}T00:00:00`);
    while (dateSet.has(streakCursor.toISOString().split("T")[0])) {
      currentStreak += 1;
      streakCursor = subDays(streakCursor, 1);
    }

    let longestStreak = 0;
    let activeStreak = 0;
    let previousDate: Date | null = null;
    uniqueSortedDates.forEach((dateString) => {
      const date = parseISO(`${dateString}T00:00:00`);
      if (!previousDate) {
        activeStreak = 1;
      } else if (differenceInCalendarDays(date, previousDate) === 1) {
        activeStreak += 1;
      } else {
        activeStreak = 1;
      }
      if (activeStreak > longestStreak) {
        longestStreak = activeStreak;
      }
      previousDate = date;
    });

    const weeklyDates = getLastDays(7);
    const monthlyDates = getLastDays(30);
    const weeklyCompleted = weeklyDates.filter((date) => dateSet.has(date)).length;
    const monthlyCompleted = monthlyDates.filter((date) => dateSet.has(date)).length;

    const weeklyCompletionRate = Math.round((weeklyCompleted / 7) * 100);
    const monthlyCompletionRate = Math.round((monthlyCompleted / 30) * 100);

    const weeklyBarData = weeklyDates.map((date) => ({
      date: date.slice(5),
      completed: habits.filter((habit) => habit.completedDates.includes(date)).length,
    }));

    return {
      currentStreak,
      longestStreak,
      weeklyCompletionRate,
      monthlyCompletionRate,
      weeklyBarData,
    };
  }, [habits]);
}
