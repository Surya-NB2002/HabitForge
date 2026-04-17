import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Modal } from "../../components/ui/Modal";
import type { Habit } from "../../types";
import { useAppDispatch, useAppSelector } from "../../hooks/store";
import { addHabit, removeHabit, toggleHabitCompletion, updateHabit } from "./habitsSlice";
import { HabitForm } from "./HabitForm";
import { HabitCard } from "./HabitCard";
import { Button } from "../../components/ui/Button";
import { getTodayISODate } from "../../utils/dateUtils";

type HabitListProps = {
  mode: "today" | "all";
};

export function HabitList({ mode }: HabitListProps) {
  const dispatch = useAppDispatch();
  const habits = useAppSelector((state) => state.habits.items);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>(undefined);
  const today = getTodayISODate();
  const todayWeekDay = new Date().getDay();

  const filteredHabits = useMemo(() => {
    if (mode === "all") {
      return habits;
    }
    return habits.filter((habit) => {
      if (habit.frequency === "daily") {
        return true;
      }
      return habit.targetDays.includes(todayWeekDay);
    });
  }, [habits, mode, todayWeekDay]);

  const openCreate = () => {
    setEditingHabit(undefined);
    setIsModalOpen(true);
  };

  const openEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  const handleDelete = (habit: Habit) => {
    const confirmed = window.confirm(`Delete "${habit.title}" and completion history?`);
    if (confirmed) {
      dispatch(removeHabit(habit.id));
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">{mode === "today" ? "Today" : "All Habits"}</h2>
        <Button onClick={openCreate} aria-label="Create habit" className="shrink-0">
          Add Habit
        </Button>
      </div>

      {filteredHabits.length === 0 ? (
        <p className="rounded-2xl border border-border bg-surface p-6 text-sm text-text/70">
          No habits found for this view.
        </p>
      ) : (
        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
          <AnimatePresence>
            {filteredHabits.map((habit) => (
              <motion.div
                key={habit.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <HabitCard
                  habit={habit}
                  isCompleted={habit.completedDates.includes(today)}
                  onToggle={(id) => dispatch(toggleHabitCompletion({ id, date: today }))}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <Modal
        isOpen={isModalOpen}
        title={editingHabit ? "Edit Habit" : "Create Habit"}
        onClose={() => setIsModalOpen(false)}
      >
        <HabitForm
          initialHabit={editingHabit}
          onCancel={() => setIsModalOpen(false)}
          onSubmit={(habit) => {
            if (editingHabit) {
              dispatch(updateHabit(habit));
            } else {
              dispatch(addHabit(habit));
            }
            setIsModalOpen(false);
          }}
        />
      </Modal>
    </section>
  );
}
