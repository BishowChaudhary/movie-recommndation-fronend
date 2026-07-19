import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  BarChart3,
  CalendarDays,
  ImagePlus,
  Loader2,
  Megaphone,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { HallerLayout } from "@/components/haller/HallerLayout";
import { ApprovalGate } from "@/pages/haller/Screens";
import { MovieCombobox } from "@/pages/haller/_movie-combobox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  extractApiErrorMessage,
  hallerAPI,
  hallerAdvertisementsAPI,
  mediaUrl,
  type ApiAdvertisement,
} from "@/services/api";

type AdForm = {
  id?: number;
  movie: string;
  movieLabel: string;
  title: string;
  subtitle: string;
  description: string;
  cta_label: string;
  start_date: string;
  end_date: string;
};

const dateOnly = (date: Date) => {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
};

const defaultForm = (): AdForm => {
  const today = new Date();
  const nextMonth = new Date();
  nextMonth.setDate(today.getDate() + 30);
  return {
    movie: "",
    movieLabel: "",
    title: "",
    subtitle: "",
    description: "",
    cta_label: "Book Now",
    start_date: dateOnly(today),
    end_date: dateOnly(nextMonth),
  };
};

function buildFormData(form: AdForm, imageFile: File | null) {
  const data = new FormData();
  data.append("movie", form.movie);
  data.append("title", form.title.trim());
  data.append("subtitle", form.subtitle.trim());
  data.append("description", form.description.trim());
  data.append("cta_label", form.cta_label.trim() || "Book Now");
  data.append("placement", "HOME_FEATURED");
  data.append("start_date", form.start_date);
  data.append("end_date", form.end_date);
  data.append("priority", "0");
  if (imageFile) data.append("banner_image", imageFile);
  return data;
}

function statusBadge(ad: ApiAdvertisement) {
  const today = dateOnly(new Date());
  if (!ad.is_active) return { label: "Pending review", className: "bg-muted text-muted-foreground" };
  if (ad.start_date > today) return { label: "Scheduled", className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" };
  if (ad.end_date < today) return { label: "Expired", className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300" };
  return { label: "Live", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300" };
}

export default function HallerAdvertisements() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<AdForm>(() => defaultForm());
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = "Advertisements · Haller Dashboard";
  }, []);

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const { data: dashboard } = useQuery({ queryKey: ["haller-dashboard"], queryFn: hallerAPI.dashboard });
  const { data: ads = [], isLoading } = useQuery({
    queryKey: ["haller-advertisements"],
    queryFn: hallerAdvertisementsAPI.list,
  });

  const isApproved = dashboard?.application_status === "APPROVED";

  const resetForm = () => {
    setForm(defaultForm());
    setImageFile(null);
    setPreview(null);
    setError(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["haller-advertisements"] });

  const createMutation = useMutation({
    mutationFn: hallerAdvertisementsAPI.create,
    onSuccess: () => {
      invalidate();
      toast.success("Advertisement submitted — an admin will review it before it goes live.");
      resetForm();
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: FormData }) => hallerAdvertisementsAPI.update(id, data),
    onSuccess: () => {
      invalidate();
      toast.success("Advertisement updated");
      resetForm();
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: hallerAdvertisementsAPI.delete,
    onSuccess: () => {
      invalidate();
      toast.success("Advertisement removed");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const onPickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setImageFile(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const startEdit = (ad: ApiAdvertisement) => {
    setForm({
      id: ad.id,
      movie: String(ad.movie),
      movieLabel: ad.movie_name,
      title: ad.title,
      subtitle: ad.subtitle ?? "",
      description: ad.description ?? "",
      cta_label: ad.cta_label || "Book Now",
      start_date: ad.start_date,
      end_date: ad.end_date,
    });
    setImageFile(null);
    setPreview(mediaUrl(ad.banner_image || ad.hero_image || ad.movie_cover || ad.movie_poster) || null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.movie) {
      setError("Select a movie to advertise.");
      return;
    }
    if (!form.title.trim()) {
      setError("Enter a title for the advertisement.");
      return;
    }
    const data = buildFormData(form, imageFile);
    if (form.id) {
      updateMutation.mutate({ id: form.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  if (!isApproved) {
    return (
      <HallerLayout title="Advertisements" subtitle="Promote your showtimes to nearby viewers">
        <ApprovalGate />
      </HallerLayout>
    );
  }

  return (
    <HallerLayout title="Advertisements" subtitle="Promote your hall's movies — new ads are reviewed before going live">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,420px)_1fr]">
        <section className="rounded-xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold">
              <Megaphone className="h-5 w-5" />
              {form.id ? "Edit advertisement" : "New advertisement"}
            </h2>
            {form.id && (
              <Button variant="ghost" size="sm" onClick={resetForm}>
                <X className="mr-1 h-4 w-4" /> Cancel
              </Button>
            )}
          </div>

          {error && (
            <div className="mb-4 flex gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Banner artwork</Label>
              <div className="aspect-video overflow-hidden rounded-lg border bg-background">
                {preview ? (
                  <img src={preview} alt="Banner preview" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                    <ImagePlus className="h-8 w-8" />
                    <span className="text-xs">Movie cover is used if no banner is uploaded</span>
                  </div>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={onPickImage} className="text-sm" />
            </div>

            <MovieCombobox
              selectedLabel={form.movieLabel}
              onSelect={(m) => setForm((prev) => ({ ...prev, movie: String(m.id), movieLabel: m.name }))}
            />

            <div className="space-y-1.5">
              <Label>Title *</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Now showing at our hall"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Subtitle</Label>
              <Input
                value={form.subtitle}
                onChange={(e) => setForm((prev) => ({ ...prev, subtitle: e.target.value }))}
                placeholder="Book your seats today"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Short promotional copy."
                className="min-h-24"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Button label</Label>
              <Input
                value={form.cta_label}
                onChange={(e) => setForm((prev) => ({ ...prev, cta_label: e.target.value }))}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Start date</Label>
                <Input
                  type="date"
                  value={form.start_date}
                  onChange={(e) => setForm((prev) => ({ ...prev, start_date: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label>End date</Label>
                <Input
                  type="date"
                  value={form.end_date}
                  onChange={(e) => setForm((prev) => ({ ...prev, end_date: e.target.value }))}
                />
              </div>
            </div>

            <Button type="submit" disabled={isSaving} className="w-full">
              {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
              {form.id ? "Save changes" : "Submit for review"}
            </Button>
          </form>
        </section>

        <section>
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : ads.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card p-10 text-center text-muted-foreground">
              <Megaphone className="mx-auto mb-3 h-8 w-8" />
              <p className="font-medium">No advertisements yet</p>
              <p className="text-sm">Create one to promote your showtimes on the home page.</p>
            </div>
          ) : (
            <div className="divide-y divide-border rounded-xl border bg-card">
              {ads.map((ad) => (
                <AdRow
                  key={ad.id}
                  ad={ad}
                  onEdit={() => startEdit(ad)}
                  onDelete={() => {
                    if (confirm(`Delete "${ad.title}"?`)) deleteMutation.mutate(ad.id);
                  }}
                  deleting={deleteMutation.isPending && deleteMutation.variables === ad.id}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </HallerLayout>
  );
}

function AdRow({
  ad,
  onEdit,
  onDelete,
  deleting,
}: {
  ad: ApiAdvertisement;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  const state = statusBadge(ad);
  const image = mediaUrl(ad.banner_image || ad.hero_image || ad.movie_cover || ad.movie_poster);

  return (
    <article className="grid gap-4 p-4 md:grid-cols-[180px_1fr_auto]">
      <div className="aspect-video overflow-hidden rounded-lg bg-background">
        {image ? (
          <img src={image} alt={ad.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <ImagePlus className="h-6 w-6" />
          </div>
        )}
      </div>

      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className={state.className}>{state.label}</Badge>
        </div>
        <h3 className="truncate text-base font-semibold text-foreground">{ad.title}</h3>
        <p className="truncate text-sm text-muted-foreground">{ad.subtitle || ad.movie_name}</p>
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" /> {ad.start_date} to {ad.end_date}
          </span>
          <span className="inline-flex items-center gap-1">
            <BarChart3 className="h-3.5 w-3.5" /> {ad.total_impressions} views, {ad.total_clicks} clicks
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1 md:flex-col md:items-end md:justify-start">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400" onClick={onEdit}>
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit advertisement</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive"
          onClick={onDelete}
          disabled={deleting}
        >
          {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          <span className="sr-only">Delete advertisement</span>
        </Button>
      </div>
    </article>
  );
}
