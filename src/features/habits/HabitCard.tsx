import { motion } from "framer-motion";
import {
  Activity,
  BookOpen,
  Briefcase,
  Dumbbell,
  Edit3,
  HeartPulse,
  Trash2,
  UserRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import type { Habit, HabitCategory } from "../../types";

type HabitCardProps = {
  habit: Habit;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
};

const categoryIcons: Record<HabitCategory, LucideIcon> = {
  health: HeartPulse,
  fitness: Dumbbell,
  productivity: Briefcase,
  mindfulness: Activity,
  learning: BookOpen,
  finance: Wallet,
  personal: UserRound,
};

export function HabitCard({ habit, isCompleted, onToggle, onEdit, onDelete }: HabitCardProps) {
  const CategoryIcon = categoryIcons[habit.category] ?? Briefcase;

  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-background">
            <CategoryIcon size={16} />
          </span>
          <div>
            <h3 className="text-base font-semibold">{habit.title}</h3>
            {habit.description ? <p className="text-sm text-text/70">{habit.description}</p> : null}
            <p className="mt-1 text-xs capitalize text-text/60">{habit.category}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            className="rounded-lg p-2 transition hover:bg-background"
            aria-label={`Edit ${habit.title}`}
            onClick={() => onEdit(habit)}
          >
            <Edit3 size={16} />
          </button>
          <button
            className="rounded-lg p-2 transition hover:bg-background"
            aria-label={`Delete ${habit.title}`}
            onClick={() => onDelete(habit)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <motion.div layout>
        <Button
          className="w-full"
          variant={isCompleted ? "secondary" : "primary"}
          onClick={() => onToggle(habit.id)}
          aria-label={`Toggle completion for ${habit.title}`}
        >
          <motion.span
            key={isCompleted ? "done" : "todo"}
            initial={{ scale: 0.9, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.15 }}
          >
            {isCompleted ? "Completed Today" : "Mark Complete"}
          </motion.span>
        </Button>
      </motion.div>
    </Card>
  );
}
