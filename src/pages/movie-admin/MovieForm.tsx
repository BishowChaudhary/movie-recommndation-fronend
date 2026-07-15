import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, ChevronLeft, ChevronRight, Loader2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import {
  adminCategoriesAPI, adminDirectorsAPI, adminGenresAPI,
  adminLanguagesAPI, adminMoodsAPI, adminMoviesAPI,
  adminMovieTypesAPI, adminProducersAPI, adminWritersAPI,
  type AdminMovie,
} from "@/services/adminApi";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { extractApiErrorMessage } from "@/services/api";

const STEPS = [
  "Basic Info",
  "Classification",
  "People",
  "Media & Trailers",
  "Recommendations",
  "Review & Publish",
];

const MOODS_LEGACY = [
  "FUNNY", "ROMANTIC", "EMOTIONAL", "SAD", "FAMILY_FRIENDLY",
  "MOTIVATIONAL", "ACTION_MOOD", "DARK", "SUSPENSEFUL",
  "INSPIRATIONAL", "CULTURAL", "PATRIOTIC", "HEART_TOUCHING",
  "LIGHT_WATCH", "SERIOUS", "FEEL_GOOD",
];

function StepIndicator({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-colors ${
              i < step
                ? "bg-red-600 text-white"
                : i === step
                ? "border-2 border-red-600 text-red-400"
                : "bg-zinc-800 text-zinc-500"
            }`}
          >
            {i < step ? <Check className="h-4 w-4" /> : i + 1}
          </div>
          {i < total - 1 && (
            <div className={`h-0.5 w-8 ${i < step ? "bg-red-600" : "bg-zinc-800"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function MultiSelect({
  options, selected, onChange, placeholder,
}: {
  options: { id: number; name: string }[];
  selected: number[];
  onChange: (ids: number[]) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {selected.map((id) => {
          const opt = options.find((o) => o.id === id);
          return opt ? (
            <Badge key={id} className="bg-red-900 text-red-200 gap-1">
              {opt.name}
              <button onClick={() => onChange(selected.filter((s) => s !== id))}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ) : null;
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {options
          .filter((o) => !selected.includes(o.id))
          .map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange([...selected, opt.id])}
              className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs text-zinc-300 transition-colors hover:border-red-600 hover:text-white"
            >
              <Plus className="mr-1 inline h-3 w-3" />
              {opt.name}
            </button>
          ))}
      </div>
      {options.length === 0 && (
        <p className="text-xs text-zinc-600">{placeholder ?? "No options available"}</p>
      )}
    </div>
  );
}

type FormData = {
  name: string; title_nepali: string; title_english: string;
  short_description: string; description: string;
  story_summary: string; main_message: string; theme: string;
  movie_type_id: string; language: string;
  release_date: string; runtime_minutes: string; country: string;
  status: string; is_featured: boolean; is_trending: boolean;
  is_recommended: boolean; is_active: boolean; priority_score: string;
  meta_title: string; meta_description: string; keywords: string;
  genre_ids: number[]; category_ids: number[]; subcategory_ids: number[];
  mood_ids: number[]; director_ids: number[]; producer_ids: number[]; writer_ids: number[];
  legacy_moods: string[];
  trailer_youtube_url: string; trailer_title: string;
};

const DEFAULT_FORM: FormData = {
  name: "", title_nepali: "", title_english: "",
  short_description: "", description: "",
  story_summary: "", main_message: "", theme: "",
  movie_type_id: "", language: "Nepali",
  release_date: "", runtime_minutes: "120", country: "Nepal",
  status: "DRAFT", is_featured: false, is_trending: false,
  is_recommended: false, is_active: true, priority_score: "0",
  meta_title: "", meta_description: "", keywords: "",
  genre_ids: [], category_ids: [], subcategory_ids: [],
  mood_ids: [], director_ids: [], producer_ids: [], writer_ids: [],
  legacy_moods: [],
  trailer_youtube_url: "", trailer_title: "",
};

function movieToForm(m: AdminMovie): FormData {
  return {
    name: m.name, title_nepali: m.title_nepali ?? "", title_english: m.title_english ?? "",
    short_description: m.short_description ?? "", description: m.description,
    story_summary: m.story_summary ?? "", main_message: m.main_message ?? "",
    theme: m.theme ?? "", movie_type_id: String(m.movie_type?.id ?? ""),
    language: m.language, release_date: m.release_date,
    runtime_minutes: String(m.runtime_minutes), country: m.country,
    status: m.status, is_featured: m.is_featured, is_trending: m.is_trending,
    is_recommended: m.is_recommended, is_active: m.is_active,
    priority_score: String(m.priority_score),
    meta_title: m.meta_title ?? "", meta_description: m.meta_description ?? "",
    keywords: m.keywords ?? "",
    genre_ids: m.genres.map((g) => g.id),
    category_ids: m.categories.map((c) => c.id),
    subcategory_ids: m.subcategories.map((s) => s.id),
    mood_ids: m.moods.map((mo) => mo.id),
    director_ids: m.directors.map((d) => d.id),
    producer_ids: m.producers.map((p) => p.id),
    writer_ids: m.writers.map((w) => w.id),
    legacy_moods: [],
    trailer_youtube_url: "", trailer_title: "",
  };
}

export default function MovieForm() {
  const [, navigate] = useLocation();
  const [matchEdit, paramsEdit] = useRoute("/movie-admin/movies/:id/edit");
  const movieId = matchEdit ? Number(paramsEdit?.id) : null;
  const isEdit = !!movieId;

  const qc = useQueryClient();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(DEFAULT_FORM);

  const { data: existingMovie } = useQuery({
    queryKey: ["admin-movie", movieId],
    queryFn: () => adminMoviesAPI.get(movieId!),
    enabled: isEdit,
  });

  useEffect(() => {
    if (existingMovie) setForm(movieToForm(existingMovie));
  }, [existingMovie]);

  const { data: genres = [] } = useQuery({ queryKey: ["admin-genres"], queryFn: adminGenresAPI.list });
  const { data: categories = [] } = useQuery({ queryKey: ["admin-categories"], queryFn: adminCategoriesAPI.list });
  const { data: moods = [] } = useQuery({ queryKey: ["admin-moods"], queryFn: adminMoodsAPI.list });
  const { data: movieTypes = [] } = useQuery({ queryKey: ["admin-movie-types"], queryFn: adminMovieTypesAPI.list });
  const { data: languages = [] } = useQuery({ queryKey: ["admin-languages"], queryFn: adminLanguagesAPI.list });
  const { data: directors = [] } = useQuery({ queryKey: ["admin-directors"], queryFn: adminDirectorsAPI.list });
  const { data: producers = [] } = useQuery({ queryKey: ["admin-producers"], queryFn: adminProducersAPI.list });
  const { data: writers = [] } = useQuery({ queryKey: ["admin-writers"], queryFn: adminWritersAPI.list });

  const set = (key: keyof FormData, val: unknown) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        name: form.name, title_nepali: form.title_nepali || undefined,
        title_english: form.title_english || undefined,
        short_description: form.short_description || undefined,
        description: form.description,
        story_summary: form.story_summary || undefined,
        main_message: form.main_message || undefined,
        theme: form.theme || undefined,
        movie_type_id: form.movie_type_id ? Number(form.movie_type_id) : undefined,
        language: form.language,
        release_date: form.release_date,
        duration_minutes: Number(form.runtime_minutes),
        country: form.country, status: form.status,
        is_featured: form.is_featured, is_trending: form.is_trending,
        is_recommended: form.is_recommended, is_active: form.is_active,
        priority_score: Number(form.priority_score),
        meta_title: form.meta_title || undefined,
        meta_description: form.meta_description || undefined,
        keywords: form.keywords || undefined,
        genre_ids: form.genre_ids, category_ids: form.category_ids,
        subcategory_ids: form.subcategory_ids, mood_ids: form.mood_ids,
        director_ids: form.director_ids, producer_ids: form.producer_ids,
        writer_ids: form.writer_ids, moods: form.legacy_moods,
      };
      if (isEdit) return adminMoviesAPI.update(movieId!, payload);
      return adminMoviesAPI.create(payload);
    },
    onSuccess: (movie) => {
      qc.invalidateQueries({ queryKey: ["admin-movies"] });
      toast.success(isEdit ? "Movie updated" : "Movie created");
      navigate(`/movie-admin/movies/${movie.id}/edit`);
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const renderStep = () => {
    switch (step) {
      case 0: return (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2 space-y-2">
            <Label className="text-zinc-300">Movie Name (Nepali) *</Label>
            <Input value={form.name} onChange={(e) => set("name", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" placeholder="Pashupati Prasad" required />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Nepali Title (optional)</Label>
            <Input value={form.title_nepali} onChange={(e) => set("title_nepali", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" placeholder="पशुपति प्रसाद" />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">English Title (optional)</Label>
            <Input value={form.title_english} onChange={(e) => set("title_english", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" placeholder="Pashupati Prasad" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label className="text-zinc-300">Short Description</Label>
            <Input value={form.short_description} onChange={(e) => set("short_description", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" maxLength={500} />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label className="text-zinc-300">Full Description *</Label>
            <Textarea rows={4} value={form.description} onChange={(e) => set("description", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label className="text-zinc-300">Story Summary</Label>
            <Textarea rows={3} value={form.story_summary} onChange={(e) => set("story_summary", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Main Message / Moral</Label>
            <Input value={form.main_message} onChange={(e) => set("main_message", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" placeholder="Poverty, dignity, family..." />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Theme</Label>
            <Input value={form.theme} onChange={(e) => set("theme", e.target.value)}
              className="border-zinc-700 bg-zinc-800 text-white" placeholder="Social realism" />
          </div>
        </div>
      );

      case 1: return (
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="space-y-2">
              <Label className="text-zinc-300">Movie Type</Label>
              <Select value={form.movie_type_id} onValueChange={(v) => set("movie_type_id", v)}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800 text-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-900">
                  {movieTypes.map((t) => (
                    <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Language *</Label>
              <Select value={form.language} onValueChange={(v) => set("language", v)}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-900">
                  {languages.length > 0
                    ? languages.map((l) => <SelectItem key={l.id} value={l.name}>{l.name}</SelectItem>)
                    : ["Nepali", "Newari", "Maithili", "Hindi", "English"].map((l) => (
                      <SelectItem key={l} value={l}>{l}</SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", v)}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-900">
                  {["DRAFT","UPCOMING","NOW_SHOWING","RELEASED","ARCHIVED"].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Release Date *</Label>
              <Input type="date" value={form.release_date} onChange={(e) => set("release_date", e.target.value)}
                className="border-zinc-700 bg-zinc-800 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Runtime (minutes)</Label>
              <Input type="number" value={form.runtime_minutes} onChange={(e) => set("runtime_minutes", e.target.value)}
                className="border-zinc-700 bg-zinc-800 text-white" min={1} />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Country</Label>
              <Input value={form.country} onChange={(e) => set("country", e.target.value)}
                className="border-zinc-700 bg-zinc-800 text-white" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">Genres</Label>
            <MultiSelect
              options={genres}
              selected={form.genre_ids}
              onChange={(ids) => set("genre_ids", ids)}
              placeholder="No genres — create some in Genres page"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Categories</Label>
            <MultiSelect
              options={categories}
              selected={form.category_ids}
              onChange={(ids) => set("category_ids", ids)}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Moods</Label>
            <MultiSelect
              options={moods}
              selected={form.mood_ids}
              onChange={(ids) => set("mood_ids", ids)}
            />
          </div>
        </div>
      );

      case 2: return (
        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="text-zinc-300">Directors</Label>
            <MultiSelect
              options={directors}
              selected={form.director_ids}
              onChange={(ids) => set("director_ids", ids)}
              placeholder="No directors — add in Directors page"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Producers</Label>
            <MultiSelect options={producers} selected={form.producer_ids}
              onChange={(ids) => set("producer_ids", ids)} />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Writers</Label>
            <MultiSelect options={writers} selected={form.writer_ids}
              onChange={(ids) => set("writer_ids", ids)} />
          </div>
          <p className="text-xs text-zinc-500">
            Cast members with character roles can be added after saving the movie from the movie detail page.
          </p>
        </div>
      );

      case 3: return (
        <div className="space-y-5">
          <div className="rounded-lg border border-zinc-800 bg-zinc-800/50 p-4">
            <p className="mb-3 text-sm font-medium text-zinc-300">Add YouTube Trailer</p>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-zinc-400">YouTube URL</Label>
                <Input value={form.trailer_youtube_url}
                  onChange={(e) => set("trailer_youtube_url", e.target.value)}
                  className="border-zinc-700 bg-zinc-900 text-white"
                  placeholder="https://www.youtube.com/watch?v=..." />
              </div>
              <div className="space-y-2">
                <Label className="text-zinc-400">Trailer Title</Label>
                <Input value={form.trailer_title}
                  onChange={(e) => set("trailer_title", e.target.value)}
                  className="border-zinc-700 bg-zinc-900 text-white"
                  placeholder="Official Trailer" />
              </div>
            </div>
            {form.trailer_youtube_url && (
              <div className="mt-4 aspect-video w-full max-w-md overflow-hidden rounded-lg">
                <iframe
                  src={`https://www.youtube.com/embed/${form.trailer_youtube_url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/)?.[1] ?? ""}`}
                  className="h-full w-full"
                  allowFullScreen
                  title="Trailer preview"
                />
              </div>
            )}
          </div>
          <p className="text-xs text-zinc-500">
            Poster and cover images can be uploaded after saving via the edit page.
          </p>
        </div>
      );

      case 4: return (
        <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            {([
              ["is_featured", "Featured Movie", "Show on homepage featured section"],
              ["is_trending", "Trending Movie", "Mark as trending this week"],
              ["is_recommended", "Recommended", "Include in recommendation engine"],
              ["is_active", "Active / Published", "Visible to users"],
            ] as const).map(([key, label, desc]) => (
              <div key={key} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="text-xs text-zinc-500">{desc}</p>
                </div>
                <Switch
                  checked={form[key] as boolean}
                  onCheckedChange={(v) => set(key, v)}
                />
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-300">Priority Score (boost)</Label>
            <Input type="number" value={form.priority_score} onChange={(e) => set("priority_score", e.target.value)}
              className="w-40 border-zinc-700 bg-zinc-800 text-white" min={0} max={100} step={1} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-zinc-300">Meta Title</Label>
              <Input value={form.meta_title} onChange={(e) => set("meta_title", e.target.value)}
                className="border-zinc-700 bg-zinc-800 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-300">Keywords</Label>
              <Input value={form.keywords} onChange={(e) => set("keywords", e.target.value)}
                className="border-zinc-700 bg-zinc-800 text-white" placeholder="comedy, nepali, family" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label className="text-zinc-300">Meta Description</Label>
              <Textarea rows={2} value={form.meta_description}
                onChange={(e) => set("meta_description", e.target.value)}
                className="border-zinc-700 bg-zinc-800 text-white" />
            </div>
          </div>
        </div>
      );

      case 5: return (
        <div className="space-y-4 text-sm">
          <h3 className="font-semibold text-white">Review before saving</h3>
          <div className="grid gap-3 rounded-lg border border-zinc-800 bg-zinc-800/50 p-4 md:grid-cols-2">
            <Field label="Movie Name" value={form.name} />
            <Field label="Language" value={form.language} />
            <Field label="Release Date" value={form.release_date} />
            <Field label="Runtime" value={`${form.runtime_minutes} min`} />
            <Field label="Status" value={form.status} />
            <Field label="Country" value={form.country} />
            <Field label="Genres" value={`${form.genre_ids.length} selected`} />
            <Field label="Directors" value={`${form.director_ids.length} selected`} />
          </div>
          <p className="text-zinc-500">
            {isEdit ? "Click Save to update the movie." : "Click Save to create the movie. You can add cast, poster, and more from the edit page."}
          </p>
        </div>
      );

      default: return null;
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isEdit ? `Edit Movie — ${existingMovie?.name ?? ""}` : "Add New Movie"}
          </h1>
          <p className="text-sm text-zinc-500">{STEPS[step]}</p>
        </div>

        {/* Step indicator */}
        <div className="overflow-x-auto">
          <StepIndicator step={step} total={STEPS.length} />
        </div>
        <div className="flex gap-2 text-xs text-zinc-500">
          {STEPS.map((s, i) => (
            <span key={i} className={i === step ? "text-white font-medium" : ""}>{i + 1}. {s}</span>
          ))}
        </div>

        {/* Form card */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
            className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800"
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Previous
          </Button>

          <div className="flex gap-3">
            {step < STEPS.length - 1 ? (
              <Button
                onClick={() => setStep((s) => s + 1)}
                className="bg-red-600 hover:bg-red-700"
              >
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={() => saveMutation.mutate()}
                disabled={saveMutation.isPending || !form.name || !form.description}
                className="bg-red-600 hover:bg-red-700"
              >
                {saveMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isEdit ? "Save Changes" : "Create Movie"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-zinc-500">{label}</p>
      <p className="font-medium text-white">{value || "—"}</p>
    </div>
  );
}
