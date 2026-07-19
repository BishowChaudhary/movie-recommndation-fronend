import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BarChart3,
  CalendarDays,
  Edit,
  Eye,
  ImagePlus,
  Loader2,
  Megaphone,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  adminAdvertisementsAPI,
  adminMoviesAPI,
  type AdminAdvertisement,
  type AdminMovie,
} from "@/services/adminApi";
import { extractApiErrorMessage, mediaUrl } from "@/services/api";

type BannerForm = {
  id?: number;
  movie: string;
  title: string;
  subtitle: string;
  description: string;
  cta_label: string;
  secondary_cta_label: string;
  placement: string;
  start_date: string;
  end_date: string;
  priority: string;
  target_city: string;
  is_active: boolean;
};

const dateOnly = (date: Date) => {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 10);
};

const defaultForm = (): BannerForm => {
  const today = new Date();
  const nextMonth = new Date();
  nextMonth.setDate(today.getDate() + 30);
  return {
    movie: "",
    title: "",
    subtitle: "Upcoming release",
    description: "",
    cta_label: "More Info",
    secondary_cta_label: "Play Trailer",
    placement: "HOME_HERO",
    start_date: dateOnly(today),
    end_date: dateOnly(nextMonth),
    priority: "10",
    target_city: "",
    is_active: true,
  };
};

const statusBadge = (banner: AdminAdvertisement) => {
  const today = dateOnly(new Date());
  if (!banner.is_active) return { label: "Paused", className: "bg-muted text-muted-foreground" };
  if (banner.start_date > today) return { label: "Scheduled", className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" };
  if (banner.end_date < today) return { label: "Expired", className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300" };
  return { label: "Live", className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300" };
};

const movieLabel = (movie: AdminMovie) => movie.title || movie.title_nepali || `Movie #${movie.id}`;

function buildFormData(form: BannerForm, imageFile: File | null) {
  const data = new FormData();
  data.append("movie", form.movie);
  data.append("title", form.title.trim());
  data.append("subtitle", form.subtitle.trim());
  data.append("description", form.description.trim());
  data.append("cta_label", form.cta_label.trim() || "More Info");
  data.append("secondary_cta_label", form.secondary_cta_label.trim());
  data.append("placement", form.placement);
  data.append("start_date", form.start_date);
  data.append("end_date", form.end_date);
  data.append("priority", form.priority || "0");
  data.append("target_city", form.target_city.trim());
  data.append("is_active", String(form.is_active));
  if (imageFile) data.append("banner_image", imageFile);
  return data;
}

export default function AdminAdvertisements() {
  const qc = useQueryClient();
  const [form, setForm] = useState<BannerForm>(() => defaultForm());
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [search, setSearch] = useState("");

  const params: Record<string, string> = { placement: "HOME_HERO" };
  if (search) params.q = search;

  const { data: bannerData, isLoading: loadingBanners } = useQuery({
    queryKey: ["admin-advertisements", params],
    queryFn: () => adminAdvertisementsAPI.list(params),
  });

  const { data: movieData, isLoading: loadingMovies } = useQuery({
    queryKey: ["admin-movies", "ad-selector"],
    queryFn: () => adminMoviesAPI.list({ page_size: "100" }),
  });

  const banners = bannerData?.results ?? [];
  const movieOptions = useMemo(() => {
    const movies = movieData?.results ?? [];
    return [...movies].sort((a, b) => Number(b.status === "UPCOMING") - Number(a.status === "UPCOMING"));
  }, [movieData]);

  const stats = useMemo(() => ({
    live: banners.filter((banner) => statusBadge(banner).label === "Live").length,
    scheduled: banners.filter((banner) => statusBadge(banner).label === "Scheduled").length,
    impressions: banners.reduce((sum, banner) => sum + banner.total_impressions, 0),
    clicks: banners.reduce((sum, banner) => sum + banner.total_clicks, 0),
  }), [banners]);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const resetForm = () => {
    setForm(defaultForm());
    setImageFile(null);
    setPreview("");
  };

  const createMutation = useMutation({
    mutationFn: (data: FormData) => adminAdvertisementsAPI.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-advertisements"] });
      toast.success("Promotional banner created");
      resetForm();
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: FormData }) => adminAdvertisementsAPI.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-advertisements"] });
      toast.success("Promotional banner updated");
      resetForm();
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: adminAdvertisementsAPI.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-advertisements"] });
      toast.success("Promotional banner deleted");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setImageFile(file);
    setPreview(file ? URL.createObjectURL(file) : "");
  };

  const handleEdit = (banner: AdminAdvertisement) => {
    setForm({
      id: banner.id,
      movie: String(banner.movie),
      title: banner.title,
      subtitle: banner.subtitle || "",
      description: banner.description || "",
      cta_label: banner.cta_label || "More Info",
      secondary_cta_label: banner.secondary_cta_label || "",
      placement: banner.placement || "HOME_HERO",
      start_date: banner.start_date,
      end_date: banner.end_date,
      priority: String(banner.priority ?? 0),
      target_city: banner.target_city || "",
      is_active: banner.is_active,
    });
    setImageFile(null);
    setPreview(mediaUrl(banner.banner_image || banner.hero_image || banner.movie_cover || banner.movie_poster) || "");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.movie) {
      toast.error("Please select an upcoming movie");
      return;
    }
    if (!form.title.trim()) {
      toast.error("Please enter a banner title");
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

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Promotional Banners</h1>
            <p className="text-sm text-muted-foreground">Promote upcoming movies in the home page hero.</p>
          </div>
          <div className="ml-auto grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric label="Live" value={stats.live} />
            <Metric label="Scheduled" value={stats.scheduled} />
            <Metric label="Impressions" value={stats.impressions} />
            <Metric label="Clicks" value={stats.clicks} />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[430px_1fr]">
          <section className="rounded-xl border bg-card p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-foreground">{form.id ? "Edit banner" : "Create banner"}</h2>
                <p className="text-xs text-muted-foreground">Use a wide cinematic image for best results.</p>
              </div>
              {form.id ? (
                <Button type="button" variant="outline" size="sm" className="border-border" onClick={resetForm}>
                  <X className="mr-2 h-4 w-4" />
                  Cancel
                </Button>
              ) : (
                <Megaphone className="h-5 w-5 text-primary" />
              )}
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label className="text-foreground">Movie *</Label>
                <Select value={form.movie} onValueChange={(movie) => setForm((prev) => ({ ...prev, movie }))}>
                  <SelectTrigger className="border-border bg-background text-foreground">
                    <SelectValue placeholder={loadingMovies ? "Loading movies..." : "Select upcoming movie"} />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-card">
                    {movieOptions.map((movie) => (
                      <SelectItem key={movie.id} value={String(movie.id)}>
                        {movieLabel(movie)} {movie.status === "UPCOMING" ? "(Upcoming)" : `(${movie.status})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Banner artwork</Label>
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
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border-border bg-background text-foreground file:text-foreground"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title *">
                  <Input
                    value={form.title}
                    onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                    placeholder="Himal Ko Katha this Friday"
                    className="border-border bg-background text-foreground"
                  />
                </Field>
                <Field label="Subtitle">
                  <Input
                    value={form.subtitle}
                    onChange={(event) => setForm((prev) => ({ ...prev, subtitle: event.target.value }))}
                    placeholder="Upcoming release"
                    className="border-border bg-background text-foreground"
                  />
                </Field>
              </div>

              <Field label="Description">
                <Textarea
                  value={form.description}
                  onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
                  placeholder="Short promotional copy for the home hero."
                  className="min-h-24 border-border bg-background text-foreground"
                />
              </Field>

              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Primary CTA">
                  <Input
                    value={form.cta_label}
                    onChange={(event) => setForm((prev) => ({ ...prev, cta_label: event.target.value }))}
                    className="border-border bg-background text-foreground"
                  />
                </Field>
                <Field label="Secondary CTA">
                  <Input
                    value={form.secondary_cta_label}
                    onChange={(event) => setForm((prev) => ({ ...prev, secondary_cta_label: event.target.value }))}
                    className="border-border bg-background text-foreground"
                  />
                </Field>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Start date">
                  <Input
                    type="date"
                    value={form.start_date}
                    onChange={(event) => setForm((prev) => ({ ...prev, start_date: event.target.value }))}
                    className="border-border bg-background text-foreground"
                  />
                </Field>
                <Field label="End date">
                  <Input
                    type="date"
                    value={form.end_date}
                    onChange={(event) => setForm((prev) => ({ ...prev, end_date: event.target.value }))}
                    className="border-border bg-background text-foreground"
                  />
                </Field>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Priority">
                  <Input
                    type="number"
                    min="0"
                    value={form.priority}
                    onChange={(event) => setForm((prev) => ({ ...prev, priority: event.target.value }))}
                    className="border-border bg-background text-foreground"
                  />
                </Field>
                <Field label="Target city">
                  <Input
                    value={form.target_city}
                    onChange={(event) => setForm((prev) => ({ ...prev, target_city: event.target.value }))}
                    placeholder="Optional"
                    className="border-border bg-background text-foreground"
                  />
                </Field>
              </div>

              <div className="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
                <div>
                  <p className="text-sm font-medium text-foreground">Active banner</p>
                  <p className="text-xs text-muted-foreground">Only active banners can appear on the home hero.</p>
                </div>
                <Switch
                  checked={form.is_active}
                  onCheckedChange={(is_active) => setForm((prev) => ({ ...prev, is_active }))}
                />
              </div>

              <Button type="submit" disabled={isSaving} className="w-full bg-primary hover:bg-primary/90">
                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : form.id ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                {form.id ? "Update banner" : "Create banner"}
              </Button>
            </form>
          </section>

          <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-56 flex-1">
                <Megaphone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search banners..."
                  className="border-border bg-card pl-9 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Badge className="bg-muted text-foreground">{bannerData?.count ?? 0} banners</Badge>
            </div>

            <div className="rounded-xl border bg-card">
              {loadingBanners ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-7 w-7 animate-spin text-primary" />
                </div>
              ) : banners.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
                  <Megaphone className="h-10 w-10" />
                  <p>No promotional banners yet</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {banners.map((banner) => (
                    <BannerRow
                      key={banner.id}
                      banner={banner}
                      onEdit={() => handleEdit(banner)}
                      onDelete={() => {
                        if (confirm(`Delete "${banner.title}"?`)) deleteMutation.mutate(banner.id);
                      }}
                      deleting={deleteMutation.isPending}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-foreground">{label}</Label>
      {children}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-24 rounded-lg border bg-card px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold text-foreground">{value}</p>
    </div>
  );
}

function BannerRow({
  banner,
  onEdit,
  onDelete,
  deleting,
}: {
  banner: AdminAdvertisement;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  const state = statusBadge(banner);
  const image = mediaUrl(banner.hero_image || banner.banner_image || banner.movie_cover || banner.movie_poster);

  return (
    <article className="grid gap-4 p-4 md:grid-cols-[220px_1fr_auto]">
      <div className="aspect-video overflow-hidden rounded-lg bg-background">
        {image ? (
          <img src={image} alt={banner.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <ImagePlus className="h-7 w-7" />
          </div>
        )}
      </div>

      <div className="min-w-0 space-y-3">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge className={state.className}>{state.label}</Badge>
            <Badge variant="outline" className="border-border text-muted-foreground">
              Priority {banner.priority}
            </Badge>
            {banner.movie_status === "UPCOMING" && (
              <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Upcoming</Badge>
            )}
          </div>
          <h3 className="truncate text-lg font-semibold text-foreground">{banner.title}</h3>
          <p className="truncate text-sm text-muted-foreground">{banner.subtitle || banner.movie_name}</p>
        </div>

        <p className="line-clamp-2 text-sm text-muted-foreground">
          {banner.description || `Promoting ${banner.movie_name}.`}
        </p>

        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {banner.start_date} to {banner.end_date}
          </span>
          <span className="inline-flex items-center gap-1">
            <BarChart3 className="h-3.5 w-3.5" />
            {banner.total_impressions} views, {banner.total_clicks} clicks, {banner.ctr}% CTR
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1 md:flex-col md:items-end md:justify-start">
        <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Link href={`/movie/${banner.movie}`}>
            <Eye className="h-4 w-4" />
            <span className="sr-only">Preview movie</span>
          </Link>
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400" onClick={onEdit}>
          <Edit className="h-4 w-4" />
          <span className="sr-only">Edit banner</span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive"
          onClick={onDelete}
          disabled={deleting}
        >
          {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
          <span className="sr-only">Delete banner</span>
        </Button>
      </div>
    </article>
  );
}
