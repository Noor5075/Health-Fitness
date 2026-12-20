import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Button } from '@/src/components/ui/button';
import { cn } from '@/src/lib/utils';

type Gender = 'male' | 'female';
type Goal = 'lose' | 'maintain' | 'gain';

interface CalculationResult {
  bmi: number;
  category: 'Underweight' | 'Healthy Weight' | 'Overweight' | 'Obese';
  categoryTone: string;
  markerPercent: number;
  calories: number;
  proteinGrams: number;
  bmr: number;
}

const GOAL_OPTIONS: { value: Goal; label: string; note: string }[] = [
  { value: 'lose', label: 'Lose Fat', note: '−400 kcal/day' },
  { value: 'maintain', label: 'Maintain', note: 'Balanced' },
  { value: 'gain', label: 'Build Muscle', note: '+300 kcal/day' },
];

export function BmiCalculator() {
  const [weight, setWeight] = useState('74');
  const [height, setHeight] = useState('175');
  const [age, setAge] = useState('29');
  const [gender, setGender] = useState<Gender>('male');
  const [goal, setGoal] = useState<Goal>('maintain');

  const result = useMemo<CalculationResult | null>(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (
      Number.isNaN(w) ||
      Number.isNaN(h) ||
      Number.isNaN(a) ||
      w < 30 ||
      w > 250 ||
      h < 120 ||
      h > 240 ||
      a < 14 ||
      a > 95
    ) {
      return null;
    }

    const heightM = h / 100;
    const bmi = w / (heightM * heightM);

    let category: CalculationResult['category'] = 'Healthy Weight';
    let categoryTone = 'text-emerald-700 dark:text-emerald-400';

    if (bmi < 18.5) {
      category = 'Underweight';
      categoryTone = 'text-sky-700 dark:text-sky-400';
    } else if (bmi < 25) {
      category = 'Healthy Weight';
      categoryTone = 'text-emerald-700 dark:text-emerald-400';
    } else if (bmi < 30) {
      category = 'Overweight';
      categoryTone = 'text-amber-700 dark:text-amber-400';
    } else {
      category = 'Obese';
      categoryTone = 'text-rose-700 dark:text-rose-400';
    }

    // Clamp BMI visual indicator between 15 and 35
    const markerPercent = Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100));

    // Mifflin-St Jeor equation with moderate activity factor (1.55)
    const bmr = 10 * w + 6.25 * h - 5 * a + (gender === 'male' ? 5 : -161);
    const tdee = bmr * 1.55;
    const goalAdjustment = goal === 'lose' ? -400 : goal === 'gain' ? 300 : 0;
    const calories = Math.max(1200, Math.round((tdee + goalAdjustment) / 10) * 10);

    const proteinPerKg = goal === 'lose' ? 2.0 : goal === 'gain' ? 1.8 : 1.6;
    const proteinGrams = Math.round(w * proteinPerKg);

    return {
      bmi: Math.round(bmi * 10) / 10,
      category,
      categoryTone,
      markerPercent,
      calories,
      proteinGrams,
      bmr: Math.round(bmr),
    };
  }, [weight, height, age, gender, goal]);

  const handleReset = () => {
    setWeight('74');
    setHeight('175');
    setAge('29');
    setGender('male');
    setGoal('maintain');
  };

  const goalLabel = GOAL_OPTIONS.find((g) => g.value === goal)?.label ?? goal;

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Inputs */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <Calculator className="h-4.5 w-4.5" aria-hidden="true" />
                <span className="text-xs font-semibold">Interactive Tool</span>
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-2xl">BMI &amp; Daily Protein Calculator</CardTitle>
              </CardHeader>
              <p className="text-sm text-muted-foreground">
                Runs instantly in your browser using the Mifflin-St Jeor formula (moderate activity,
                3–4 workouts per week).
              </p>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
              Reset
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="bmi-weight">Weight (kg)</Label>
              <Input
                id="bmi-weight"
                type="number"
                inputMode="decimal"
                min={30}
                max={250}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                aria-describedby="bmi-weight-hint"
              />
              <p id="bmi-weight-hint" className="text-[11px] text-muted-foreground">
                30 – 250 kg
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bmi-height">Height (cm)</Label>
              <Input
                id="bmi-height"
                type="number"
                inputMode="decimal"
                min={120}
                max={240}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                aria-describedby="bmi-height-hint"
              />
              <p id="bmi-height-hint" className="text-[11px] text-muted-foreground">
                120 – 240 cm
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bmi-age">Age (years)</Label>
              <Input
                id="bmi-age"
                type="number"
                inputMode="numeric"
                min={14}
                max={95}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                aria-describedby="bmi-age-hint"
              />
              <p id="bmi-age-hint" className="text-[11px] text-muted-foreground">
                14 – 95 yrs
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-foreground">Gender</legend>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-secondary p-1">
                {(['male', 'female'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGender(option)}
                    aria-pressed={gender === option}
                    className={cn(
                      'h-9 rounded-md text-sm font-medium capitalize transition-colors cursor-pointer',
                      gender === option
                        ? 'bg-background text-foreground shadow-xs'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-foreground">Goal</legend>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-secondary p-1">
                {GOAL_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setGoal(option.value)}
                    aria-pressed={goal === option.value}
                    className={cn(
                      'h-9 rounded-md px-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer',
                      goal === option.value
                        ? 'bg-background text-foreground shadow-xs'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        {/* Results */}
        <CardContent className="lg:col-span-5 flex flex-col justify-between gap-6 border-t border-border bg-muted/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
          {result ? (
            <>
              <div className="space-y-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Body Mass Index (BMI)</p>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-5xl font-bold tracking-tight text-foreground tabular-nums">
                      {result.bmi.toFixed(1)}
                    </span>
                    <span className={cn('text-sm font-semibold', result.categoryTone)}>
                      {result.category}
                    </span>
                  </div>
                </div>

                {/* BMI Scale Bar */}
                <div className="space-y-1.5">
                  <div className="relative h-2.5 w-full overflow-hidden rounded-full flex">
                    <div className="w-[17.5%] bg-sky-400" title="Underweight (<18.5)" />
                    <div className="w-[32.5%] bg-emerald-500" title="Healthy (18.5–24.9)" />
                    <div className="w-[25%] bg-amber-400" title="Overweight (25–29.9)" />
                    <div className="w-[25%] bg-rose-500" title="Obese (30+)" />
                    <span
                      aria-hidden="true"
                      style={{ left: `calc(${result.markerPercent}% - 2px)` }}
                      className="absolute inset-y-0 w-1 rounded-full bg-navy-950 ring-2 ring-white dark:bg-white dark:ring-navy-950 transition-all duration-200"
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
                    <span>15</span>
                    <span>18.5</span>
                    <span>25</span>
                    <span>30</span>
                    <span>35+</span>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-4 border-t border-border pt-5 tabular-nums">
                  <div className="space-y-1">
                    <dt className="text-xs text-muted-foreground">Daily Calories</dt>
                    <dd className="font-display text-2xl font-bold text-foreground">
                      {result.calories.toLocaleString('en-US')}{' '}
                      <span className="text-xs font-medium text-muted-foreground">kcal</span>
                    </dd>
                    <dd className="text-[11px] text-muted-foreground">Goal: {goalLabel}</dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="text-xs text-muted-foreground">Daily Protein</dt>
                    <dd className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                      {result.proteinGrams}{' '}
                      <span className="text-xs font-medium text-muted-foreground">g / day</span>
                    </dd>
                    <dd className="text-[11px] text-muted-foreground">
                      Est. BMR: {result.bmr} kcal
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <Button asChild variant="navy" className="w-full justify-between">
                  <Link
                    to="/assistant"
                    state={{
                      prefill: `My BMI is ${result.bmi.toFixed(1)} (${result.category}), and my estimated daily target is ${result.calories} kcal with ${result.proteinGrams}g protein to ${goalLabel.toLowerCase()}. Can you recommend classes or meals?`,
                    }}
                  >
                    <span>Ask AI for a Plan</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Information is general and not medical advice.</span>
                </p>
              </div>
            </>
          ) : (
            <div className="my-auto py-8 text-center space-y-2">
              <p className="font-display text-base font-semibold text-foreground">
                Enter valid measurements
              </p>
              <p className="text-sm text-muted-foreground">
                Please enter weight (30–250 kg), height (120–240 cm), and age (14–95 years) to see
                your BMI, calorie, and protein estimates.
              </p>
            </div>
          )}
        </CardContent>
      </div>
    </Card>
  );
}
