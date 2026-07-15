import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "wouter";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Film, Loader2, Sparkles } from "lucide-react";
import { ApiErrorLogPanel } from "@/components/ApiErrorLog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import {
  catalogAPI,
  ChoiceOption,
  extractApiErrorMessage,
  Genre,
  preferencesAPI,
} from "@/services/api";

const PERSONAS: ChoiceOption[] = [
  { value: "CASUAL_VIEWER", label: "Casual Viewer" },
  { value: "FAMILY_VIEWER", label: "Family Viewer" },
  { value: "ACTION_FAN", label: "Action Fan" },
  { value: "ROMANCE_FAN", label: "Romance Fan" },
  { value: "CRITIC", label: "Cinema Critic" },
  { value: "HALL_EXPLORER", label: "Hall Explorer" },
  { value: "DATE_NIGHT", label: "Date Night" },
  { value: "STUDENT", label: "Student" },
];

const MOODS: ChoiceOption[] = [
  { value: "ROMANTIC", label: "Romantic" },
  { value: "EMOTIONAL", label: "Emotional" },
  { value: "FUNNY", label: "Funny" },
  { value: "FAMILY", label: "Family" },
  { value: "ACTION", label: "Action" },
  { value: "MOTIVATIONAL", label: "Motivational" },
  { value: "THRILLER", label: "Thriller" },
  { value: "HORROR", label: "Horror" },
];

const STEPS = ["Who watches", "Taste", "How you watch", "Finish"];
const LANGUAGES = ["Nepali", "Newari", "Hindi", "English"];
const DECADES = ["1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];
const WATCH_MODES = ["THEATER", "HOME", "MOBILE", "GROUP_SCREENING"];
const CONTEXTS = ["SOLO", "FAMILY", "FRIENDS", "DATE_NIGHT", "WEEKEND"];
const PACE = ["SLOW_BURN", "BALANCED", "FAST_PACED"];
const DEPTH = ["LIGHT", "BALANCED", "DEEP"];
const GOALS = ["RELAX", "DISCOVER", "FEEL_GOOD", "LEARN", "DATE_NIGHT", "FAMILY_TIME"];
const AVAILABILITY = ["NOW_SHOWING", "STREAMING", "FREE_ONLINE", "ANY"];
const WARNINGS = ["HORROR", "VIOLENCE", "SAD_ENDING", "ADULT_THEMES"];

const PERSONA_DESCRIPTIONS: Record<string, string> = {
  CASUAL_VIEWER: "Easy picks for any free evening.",
  FAMILY_VIEWER: "Cleaner, shared movies for home or halls.",
  ACTION_FAN: "Fast stories, fights, thrill, and energy.",
  ROMANCE_FAN: "Love stories, songs, and emotions.",
  CRITIC: "Stronger story, acting, and cinema craft.",
  HALL_EXPLORER: "Movies worth watching in nearby halls.",
  DATE_NIGHT: "Warm, fun movies for two people.",
  STUDENT: "Fresh, quick, and budget-friendly picks.",
};

const QUICK_PRESETS = [
  {
    title: "Family night",
    description: "Safe, funny, emotional movies for everyone.",
    persona: "FAMILY_VIEWER",
    moods: ["FAMILY", "FUNNY", "EMOTIONAL"],
    contexts: ["FAMILY", "WEEKEND"],
    modes: ["HOME", "THEATER"],
    goals: ["FAMILY_TIME", "FEEL_GOOD"],
    pace: ["BALANCED"],
    depth: "LIGHT",
  },
  {
    title: "Theater mood",
    description: "Big, fresh films that feel better on screen.",
    persona: "HALL_EXPLORER",
    moods: ["ACTION", "THRILLER", "MOTIVATIONAL"],
    contexts: ["FRIENDS", "WEEKEND"],
    modes: ["THEATER"],
    goals: ["DISCOVER"],
    pace: ["FAST_PACED"],
    depth: "BALANCED",
  },
  {
    title: "Relax solo",
    description: "Simple personal picks after work or class.",
    persona: "CASUAL_VIEWER",
    moods: ["FUNNY", "ROMANTIC", "MOTIVATIONAL"],
    contexts: ["SOLO"],
    modes: ["HOME", "MOBILE"],
    goals: ["RELAX", "FEEL_GOOD"],
    pace: ["BALANCED"],
    depth: "BALANCED",
  },
];

const toggleString = (values: string[], value: string) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

const toggleNumber = (values: number[], value: number) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

const pretty = (value: string) => value.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function Onboarding() {
  const { user, isAuthenticated, isLoading: authLoading, refreshUser } = useAuth();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [personaOptions, setPersonaOptions] = useState<ChoiceOption[]>(PERSONAS);
  const [moodOptions, setMoodOptions] = useState<ChoiceOption[]>(MOODS);
  const [persona, setPersona] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>(["FAMILY"]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["Nepali"]);
  const [selectedDecades, setSelectedDecades] = useState<string[]>(["2020s"]);
  const [viewingContexts, setViewingContexts] = useState<string[]>(["SOLO"]);
  const [watchModes, setWatchModes] = useState<string[]>(["THEATER"]);
  const [pacePreferences, setPacePreferences] = useState<string[]>(["BALANCED"]);
  const [storyDepth, setStoryDepth] = useState("BALANCED");
  const [durationMin, setDurationMin] = useState(90);
  const [durationMax, setDurationMax] = useState(160);
  const [recommendationGoals, setRecommendationGoals] = useState<string[]>(["DISCOVER"]);
  const [availabilityPreferences, setAvailabilityPreferences] = useState<string[]>(["ANY"]);
  const [contentWarnings, setContentWarnings] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Recommendation Setup - MuvMandu";
  }, []);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [authLoading, isAuthenticated, setLocation]);

  useEffect(() => {
    const load = async () => {
      if (!isAuthenticated) return;
      try {
        setIsLoading(true);
        const [genreList, preference] = await Promise.all([
          catalogAPI.genres(),
          preferencesAPI.getMine(),
        ]);
        setGenres(genreList);
        setPersona(preference.persona || "");
        setSelectedGenres(preference.favorite_genres || []);
        setSelectedMoods(preference.preferred_moods?.length ? preference.preferred_moods : ["FAMILY"]);
        setSelectedLanguages(preference.preferred_languages?.length ? preference.preferred_languages : ["Nepali"]);
        setSelectedDecades(preference.preferred_decades?.length ? preference.preferred_decades : ["2020s"]);
        setViewingContexts(preference.viewing_contexts?.length ? preference.viewing_contexts : ["SOLO"]);
        setContentWarnings(preference.content_warnings_to_avoid || []);
        setWatchModes(preference.watch_modes?.length ? preference.watch_modes : ["THEATER"]);
        setRecommendationGoals(preference.recommendation_goals?.length ? preference.recommendation_goals : ["DISCOVER"]);
        setPacePreferences(preference.pace_preferences?.length ? preference.pace_preferences : ["BALANCED"]);
        setAvailabilityPreferences(preference.availability_preferences?.length ? preference.availability_preferences : ["ANY"]);
        setDurationMin(preference.preferred_duration_min || 90);
        setDurationMax(preference.preferred_duration_max || 160);
        setStoryDepth(preference.story_depth || "BALANCED");
        setPersonaOptions(preference.persona_choices?.length ? preference.persona_choices : PERSONAS);
        setMoodOptions(preference.mood_choices?.length ? preference.mood_choices : MOODS);
      } catch (err) {
        setError(extractApiErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [isAuthenticated]);

  const signalCount = useMemo(() => {
    return (
      Number(Boolean(persona)) +
      selectedGenres.length +
      selectedMoods.length +
      selectedLanguages.length +
      selectedDecades.length +
      viewingContexts.length +
      watchModes.length +
      pacePreferences.length +
      recommendationGoals.length +
      availabilityPreferences.length +
      Number(Boolean(storyDepth))
    );
  }, [
    availabilityPreferences,
    pacePreferences,
    persona,
    recommendationGoals,
    selectedDecades,
    selectedGenres,
    selectedLanguages,
    selectedMoods,
    storyDepth,
    viewingContexts,
    watchModes,
  ]);

  const completionPercent = Math.min(100, Math.round((signalCount / 12) * 100));
  const profileQuality = signalCount >= 10 ? "Strong" : signalCount >= 7 ? "Good" : "Basic";

  const applyPreset = (preset: (typeof QUICK_PRESETS)[number]) => {
    setPersona(preset.persona);
    setSelectedMoods((current) => Array.from(new Set([...current, ...preset.moods])));
    setViewingContexts(preset.contexts);
    setWatchModes(preset.modes);
    setRecommendationGoals(preset.goals);
    setPacePreferences(preset.pace);
    setStoryDepth(preset.depth);
    setAvailabilityPreferences(["ANY"]);
    setError(null);
  };

  const validateStep = () => {
    if (step === 0 && !persona) return "Select a persona.";
    if (step === 1 && selectedGenres.length + selectedMoods.length + selectedLanguages.length + selectedDecades.length < 3) {
      return "Choose at least three taste signals.";
    }
    if (step === 2 && (!watchModes.length || !viewingContexts.length || durationMin > durationMax)) {
      return "Set watch mode, context, and a valid duration range.";
    }
    if (step === 3 && recommendationGoals.length + availabilityPreferences.length < 2) {
      return "Choose at least one goal and one availability preference.";
    }
    return null;
  };

  const next = () => {
    const stepError = validateStep();
    if (stepError) {
      setError(stepError);
      return;
    }
    setError(null);
    setStep((current) => Math.min(current + 1, STEPS.length - 1));
  };

  const save = async () => {
    const stepError = validateStep();
    if (stepError) {
      setError(stepError);
      return;
    }
    if (signalCount < 6) {
      setError("Add a few more signals so recommendations start strong.");
      return;
    }

    try {
      setIsSaving(true);
      setError(null);
      await preferencesAPI.updateMine({
        persona,
        favorite_genres: selectedGenres,
        preferred_moods: selectedMoods,
        preferred_languages: selectedLanguages,
        preferred_decades: selectedDecades,
        viewing_contexts: viewingContexts,
        content_warnings_to_avoid: contentWarnings,
        watch_modes: watchModes,
        recommendation_goals: recommendationGoals,
        pace_preferences: pacePreferences,
        availability_preferences: availabilityPreferences,
        preferred_duration_min: durationMin,
        preferred_duration_max: durationMax,
        story_depth: storyDepth,
      });
      await refreshUser();
      setLocation("/recommendations");
    } catch (err) {
      setError(extractApiErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Film className="h-6 w-6" />
            </div>
            <h1 className="font-serif text-3xl font-bold md:text-4xl">Set up better movie picks</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Hi {user?.name || "there"}, choose what feels right. You can finish fast and adjust later from Profile.
            </p>
          </div>
          <div className="w-full rounded-md border bg-card px-4 py-3 text-sm md:w-72">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="font-semibold">{profileQuality} profile</span>
              <span className="text-muted-foreground">{signalCount} signals</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${completionPercent}%` }} />
            </div>
          </div>
        </header>

        <div className="mb-6 grid gap-2 md:grid-cols-4">
          {STEPS.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setError(null);
                setStep(index);
              }}
              className={`flex min-h-12 items-center justify-between rounded-md border px-3 text-sm font-medium transition-colors ${
                index === step ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground"
              }`}
            >
              <span>{index + 1}. {label}</span>
              {index < step && <Check className="h-4 w-4" />}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 flex gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <p className="text-sm font-medium text-destructive">{error}</p>
          </div>
        )}
        <div className="mb-4">
          <ApiErrorLogPanel />
        </div>

        <main className="rounded-lg border bg-card p-5 shadow-sm md:p-7">
          {step === 0 && (
            <section className="space-y-8">
              <div>
                <SectionTitle
                  icon={<Sparkles className="h-5 w-5" />}
                  title="Start quickly"
                  description="Pick one preset, then change anything you want."
                />
                <div className="grid gap-3 md:grid-cols-3">
                  {QUICK_PRESETS.map((preset) => (
                    <button
                      key={preset.title}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="rounded-md border bg-background p-4 text-left transition-colors hover:border-primary"
                    >
                      <span className="block font-serif text-lg font-bold">{preset.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{preset.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionTitle title="Choose your main viewer type" />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {personaOptions.map((option) => (
                    <ChoiceButton
                      key={option.value}
                      selected={persona === option.value}
                      label={option.label}
                      description={PERSONA_DESCRIPTIONS[option.value]}
                      onClick={() => setPersona(option.value)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {step === 1 && (
            <section className="space-y-8">
              <div>
                <SectionTitle title="Genres" description="Choose a few types you usually enjoy." />
                {genres.length ? (
                  <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {genres.map((genre) => (
                      <ChoiceButton
                        key={genre.id}
                        selected={selectedGenres.includes(genre.id)}
                        label={genre.name}
                        onClick={() => setSelectedGenres((prev) => toggleNumber(prev, genre.id))}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
                    Genre catalog is empty. Continue with moods, language, and viewing style.
                  </div>
                )}
              </div>

              <div>
                <SectionTitle title="Moods" description="This helps the system match how you want the movie to feel." />
                <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
                  {moodOptions.map((mood) => (
                    <ChoiceButton
                      key={mood.value}
                      selected={selectedMoods.includes(mood.value)}
                      label={mood.label}
                      onClick={() => setSelectedMoods((prev) => toggleString(prev, mood.value))}
                    />
                  ))}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <OptionGroup title="Languages" options={LANGUAGES} values={selectedLanguages} onToggle={setSelectedLanguages} />
                <OptionGroup title="Release era" options={DECADES} values={selectedDecades} onToggle={setSelectedDecades} />
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-2">
                <OptionGroup title="Where you watch" options={WATCH_MODES} values={watchModes} onToggle={setWatchModes} />
                <OptionGroup title="Who you watch with" options={CONTEXTS} values={viewingContexts} onToggle={setViewingContexts} />
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-md border bg-background p-4">
                  <Label className="mb-3 block">Duration range</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      type="number"
                      min={40}
                      max={260}
                      value={durationMin}
                      onChange={(event) => setDurationMin(Number(event.target.value))}
                    />
                    <Input
                      type="number"
                      min={40}
                      max={300}
                      value={durationMax}
                      onChange={(event) => setDurationMax(Number(event.target.value))}
                    />
                  </div>
                </div>

                <div className="rounded-md border bg-background p-4 lg:col-span-2">
                  <Label className="mb-3 block">Story depth</Label>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {DEPTH.map((item) => (
                      <ChoiceButton key={item} selected={storyDepth === item} label={pretty(item)} onClick={() => setStoryDepth(item)} />
                    ))}
                  </div>
                </div>
              </div>

              <OptionGroup title="Story pace" options={PACE} values={pacePreferences} onToggle={setPacePreferences} />
            </section>
          )}

          {step === 3 && (
            <section className="space-y-8">
              <div className="grid gap-6 lg:grid-cols-2">
                <OptionGroup title="What you want today" options={GOALS} values={recommendationGoals} onToggle={setRecommendationGoals} />
                <OptionGroup title="Where it should be available" options={AVAILABILITY} values={availabilityPreferences} onToggle={setAvailabilityPreferences} />
              </div>
              <OptionGroup title="Avoid these" options={WARNINGS} values={contentWarnings} onToggle={setContentWarnings} danger />

              <div className="rounded-md border bg-background p-4">
                <h2 className="mb-3 font-serif text-xl font-bold">Ready</h2>
                <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
                  <p>Persona: {personaOptions.find((item) => item.value === persona)?.label || "Not selected"}</p>
                  <p>Duration: {durationMin}-{durationMax} minutes</p>
                  <p>Signals: {signalCount}</p>
                </div>
              </div>
            </section>
          )}
        </main>

        <footer className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="outline" onClick={() => setStep((current) => Math.max(current - 1, 0))} disabled={step === 0 || isSaving}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {step < STEPS.length - 1 ? (
            <Button onClick={next} className="h-11 min-w-36">
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={save} disabled={isSaving} className="h-11 min-w-44">
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  Finish setup
                  <Check className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          )}
        </footer>
      </div>
    </div>
  );
}

function SectionTitle({ title, icon, description }: { title: string; icon?: ReactNode; description?: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-bold">
        {icon}
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

function ChoiceButton({
  selected,
  label,
  description,
  onClick,
}: {
  selected: boolean;
  label: string;
  description?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-12 items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors ${
        selected ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:border-primary/50"
      }`}
    >
      <span>
        <span className="block">{label}</span>
        {description && (
          <span className={`mt-1 block text-xs font-normal ${selected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
            {description}
          </span>
        )}
      </span>
      {selected && <Check className="h-4 w-4" />}
    </button>
  );
}

function OptionGroup({
  title,
  options,
  values,
  onToggle,
  danger = false,
}: {
  title: string;
  options: string[];
  values: string[];
  onToggle: (next: string[]) => void;
  danger?: boolean;
}) {
  return (
    <div className="rounded-md border bg-background p-4">
      <Label className="mb-3 block">{title}</Label>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const selected = values.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(toggleString(values, option))}
              className={`min-h-10 rounded-md border px-3 text-sm font-medium transition-colors ${
                selected
                  ? danger
                    ? "border-destructive bg-destructive/10 text-destructive"
                    : "border-primary bg-accent text-accent-foreground"
                  : "bg-card hover:border-primary/50"
              }`}
            >
              {pretty(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
