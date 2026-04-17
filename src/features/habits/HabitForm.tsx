import { useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import type { Frequency, Habit, HabitCategory } from "../../types";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { getTodayISODate } from "../../utils/dateUtils";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const categoryOptions: HabitCategory[] = [
  "health",
  "fitness",
  "productivity",
  "mindfulness",
  "learning",
  "finance",
  "personal",
];

type HabitFormProps = {
  initialHabit?: Habit;
  onSubmit: (habit: Habit) => void;
  onCancel: () => void;
};

export function HabitForm({ initialHabit, onSubmit, onCancel }: HabitFormProps) {
  const [title, setTitle] = useState(initialHabit?.title ?? "");
  const [description, setDescription] = useState(initialHabit?.description ?? "");
  const [frequency, setFrequency] = useState<Frequency>(initialHabit?.frequency ?? "daily");
  const [targetDays, setTargetDays] = useState<number[]>(
    initialHabit?.targetDays ?? [1, 2, 3, 4, 5],
  );
  const [category, setCategory] = useState<HabitCategory>(
    initialHabit?.category ?? "productivity",
  );

  const isValid = useMemo(() => title.trim().length > 0, [title]);

  const toggleTargetDay = (day: number) => {
    setTargetDays((current) =>
      current.includes(day) ? current.filter((item) => item !== day) : [...current, day],
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) {
      return;
    }
    onSubmit({
      id: initialHabit?.id ?? uuidv4(),
      title: title.trim(),
      description: description.trim() || undefined,
      frequency,
      targetDays: frequency === "daily" ? [0, 1, 2, 3, 4, 5, 6] : targetDays,
      category,
      createdAt: initialHabit?.createdAt ?? `${getTodayISODate()}T00:00:00.000Z`,
      completedDates: initialHabit?.completedDates ?? [],
    });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold">{initialHabit ? "Edit Habit" : "Create Habit"}</h2>
      <Input
        id="habit-title"
        label="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        aria-label="Habit title"
      />
      <Input
        id="habit-description"
        label="Description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        aria-label="Habit description"
      />

      <label className="flex flex-col gap-2 text-sm">
        <span>Frequency</span>
        <select
          className="rounded-xl border border-border bg-surface px-3 py-2"
          value={frequency}
          onChange={(event) => setFrequency(event.target.value as Frequency)}
          aria-label="Habit frequency"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="custom">Custom</option>
        </select>
      </label>

      {frequency !== "daily" ? (
        <div>
          <p className="mb-2 text-sm">Target Days</p>
          <div className="grid grid-cols-7 gap-2">
            {weekdays.map((day, index) => (
              <button
                key={day}
                type="button"
                className={`rounded-lg border px-2 py-1 text-xs ${
                  targetDays.includes(index) ? "border-primary bg-primary text-white" : "border-border"
                }`}
                onClick={() => toggleTargetDay(index)}
                aria-label={`Toggle ${day}`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <label className="flex flex-col gap-2 text-sm">
        <span>Category</span>
        <select
          className="rounded-xl border border-border bg-surface px-3 py-2 capitalize"
          value={category}
          onChange={(event) => setCategory(event.target.value as HabitCategory)}
          aria-label="Habit category"
        >
          {categoryOptions.map((option) => (
            <option key={option} value={option} className="capitalize">
              {option}
            </option>
          ))}
        </select>
      </label>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel} aria-label="Cancel habit form">
          Cancel
        </Button>
        <Button type="submit" disabled={!isValid} aria-label="Save habit">
          Save Habit
        </Button>
      </div>
    </form>
  );
}
