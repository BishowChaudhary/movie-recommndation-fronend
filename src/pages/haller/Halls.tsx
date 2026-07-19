import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  Building2,
  ImagePlus,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { HallerLayout } from "@/components/haller/HallerLayout";
import { LocationSearch, type ResolvedPlace } from "@/components/maps/LocationSearch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/pages/haller/_fields";
import {
  extractApiErrorMessage,
  hallerAPI,
  type Hall,
  type HallScreen,
  type HallWritePayload,
} from "@/services/api";
import { roundCoordinate } from "@/lib/utils";

interface HallForm {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  district: string;
  province: string;
  latitude: string;
  longitude: string;
  google_place_id: string;
  description: string;
}

const EMPTY: HallForm = {
  name: "", phone: "", email: "", address: "", city: "", district: "",
  province: "", latitude: "", longitude: "", google_place_id: "", description: "",
};

// Accepts Nepali mobile (10 digits starting with 9) and landline numbers
// (with a +977 country code and area code, e.g. "+977-1-4432020") — matches
// the backend's phone_validator so existing hall records with landline
// numbers can still be edited/saved without tripping validation.
const PHONE_PATTERN = /^\+?[\d\s-]{7,20}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = Partial<Record<keyof HallForm, string>>;

export default function HallerHalls() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<HallForm>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = "My Halls · Haller Dashboard";
  }, []);

  const { data: halls = [], isLoading } = useQuery({
    queryKey: ["haller-halls"],
    queryFn: hallerAPI.halls,
  });
  const { data: screens = [] } = useQuery({
    queryKey: ["haller-screens"],
    queryFn: hallerAPI.screens,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["haller-halls"] });
    queryClient.invalidateQueries({ queryKey: ["haller-dashboard"] });
  };

  const resetForm = () => {
    setForm(EMPTY);
    setEditingId(null);
    setCoverFile(null);
    setCoverPreview(null);
    if (fileRef.current) fileRef.current.value = "";
    setError(null);
    setFieldErrors({});
  };

  const saveMutation = useMutation({
    mutationFn: (payload: HallWritePayload) =>
      editingId ? hallerAPI.updateHall(editingId, payload) : hallerAPI.createHall(payload),
    onSuccess: () => {
      invalidate();
      toast.success(editingId ? "Hall updated" : "Hall submitted for approval");
      resetForm();
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: hallerAPI.deleteHall,
    onSuccess: () => {
      invalidate();
      toast.success("Hall removed");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const set = (key: keyof HallForm) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (form.name.trim().length < 2) errors.name = "Enter the hall's name.";
    if (!PHONE_PATTERN.test(form.phone.trim())) errors.phone = "Enter a valid phone number (e.g. 98XXXXXXXX or +977-1-XXXXXXX).";
    if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address.";
    if (!form.address.trim()) errors.address = "Address is required.";
    if (!form.city.trim()) errors.city = "City is required.";
    if (!form.district.trim()) errors.district = "District is required.";
    if (!form.province.trim()) errors.province = "Province is required.";
    if (!form.latitude || !form.longitude) errors.latitude = "Pin the hall's location above.";
    return errors;
  };

  const onResolved = (place: ResolvedPlace) => {
    setForm((prev) => ({
      ...prev,
      latitude: place.latitude.toFixed(7),
      longitude: place.longitude.toFixed(7),
      google_place_id: place.place_id ?? "",
      city: place.city || prev.city,
      district: place.district || prev.district,
      province: place.province || prev.province,
      address: prev.address || place.formatted_address,
    }));
  };

  const onPickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setCoverFile(file);
    setCoverPreview(file ? URL.createObjectURL(file) : null);
  };

  const startEdit = (hall: Hall) => {
    setEditingId(hall.id);
    setForm({
      name: hall.name,
      phone: hall.phone,
      email: hall.email ?? "",
      address: hall.address,
      city: hall.city,
      district: hall.district,
      province: hall.province,
      latitude: String(hall.latitude),
      longitude: String(hall.longitude),
      google_place_id: hall.google_place_id ?? "",
      description: hall.description ?? "",
    });
    setCoverFile(null);
    setCoverPreview(hall.cover_image ?? null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setError("Please fix the highlighted fields.");
      return;
    }
    saveMutation.mutate({
      name: form.name,
      phone: form.phone,
      email: form.email || null,
      address: form.address,
      city: form.city,
      district: form.district,
      province: form.province,
      // Defensive: the fields are editable by hand, and a manually typed
      // coordinate can exceed the backend's 7-decimal-place limit.
      latitude: String(roundCoordinate(Number(form.latitude))),
      longitude: String(roundCoordinate(Number(form.longitude))),
      google_place_id: form.google_place_id || null,
      description: form.description,
      total_screens: 1,
      is_active: true,
      ...(coverFile ? { cover_image: coverFile } : {}),
    });
  };

  return (
    <HallerLayout title="My Halls" subtitle="Register halls with location and a cover image">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,420px)_1fr]">
        {/* Form — a haller manages exactly one hall; once they have one, only
            editing it is offered (no second "add hall" form). */}
        {!editingId && halls.length >= 1 ? (
          <section className="rounded-xl border border-dashed bg-card p-6 text-center text-muted-foreground">
            <Building2 className="mx-auto mb-3 h-8 w-8" />
            <p className="font-medium text-foreground">You already have a hall</p>
            <p className="mt-1 text-sm">Each haller account can manage one hall. Edit it from the list to make changes.</p>
          </section>
        ) : (
          <section className="rounded-xl border bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-serif text-xl font-bold">
                <Building2 className="h-5 w-5" />
                {editingId ? "Edit hall" : "Add hall"}
              </h2>
              {editingId && (
                <Button variant="ghost" size="sm" onClick={resetForm}>
                  <X className="mr-1 h-4 w-4" /> Cancel
                </Button>
              )}
            </div>

            {error && (
              <div className="mb-4 flex gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              {/* Cover image */}
              <div className="space-y-1.5">
                <Label>Hall cover image</Label>
                <div className="flex items-center gap-3">
                  <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
                    {coverPreview ? (
                      <img src={coverPreview} alt="cover preview" className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlus className="h-6 w-6 text-muted-foreground" />
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" onChange={onPickImage} className="text-sm" />
                </div>
              </div>

              <Field label="Hall name" value={form.name} onChange={set("name")} required error={fieldErrors.name} />
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Phone" value={form.phone} onChange={set("phone")} required error={fieldErrors.phone} placeholder="98XXXXXXXX" />
                <Field label="Email" type="email" value={form.email} onChange={set("email")} required error={fieldErrors.email} />
              </div>

              {/* Location search */}
              <div className="space-y-1.5">
                <Label>Find location</Label>
                <LocationSearch
                  onResolved={onResolved}
                  selectedLabel={form.latitude && form.longitude ? `${form.city || "Pinned"} (${form.latitude}, ${form.longitude})` : null}
                />
              </div>

              <Field label="Address" value={form.address} onChange={set("address")} required error={fieldErrors.address} />
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="City" value={form.city} onChange={set("city")} required error={fieldErrors.city} />
                <Field label="District" value={form.district} onChange={set("district")} required error={fieldErrors.district} />
                <Field label="Province" value={form.province} onChange={set("province")} required error={fieldErrors.province} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Latitude" value={form.latitude} onChange={set("latitude")} error={fieldErrors.latitude} />
                <Field label="Longitude" value={form.longitude} onChange={set("longitude")} />
              </div>

              <div className="space-y-1.5">
                <Label>Description</Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Facilities, parking, sound system…"
                />
              </div>

              <Button type="submit" disabled={saveMutation.isPending} className="w-full">
                {saveMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                {editingId ? "Save changes" : "Submit hall"}
              </Button>
            </form>
          </section>
        )}

        {/* List */}
        <section>
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : halls.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card p-10 text-center text-muted-foreground">
              <Building2 className="mx-auto mb-3 h-8 w-8" />
              <p className="font-medium">No halls yet</p>
              <p className="text-sm">Add your first hall using the form.</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {halls.map((hall) => (
                <HallCard
                  key={hall.id}
                  hall={hall}
                  screens={screens.filter((s) => s.hall === hall.id)}
                  onEdit={() => startEdit(hall)}
                  onDelete={() => {
                    if (confirm(`Delete "${hall.name}"? This cannot be undone.`)) deleteMutation.mutate(hall.id);
                  }}
                  deleting={deleteMutation.isPending && deleteMutation.variables === hall.id}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </HallerLayout>
  );
}

function HallCard({
  hall,
  screens,
  onEdit,
  onDelete,
  deleting,
}: {
  hall: Hall;
  screens: HallScreen[];
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="relative h-32 bg-muted">
        {hall.cover_image ? (
          <img src={hall.cover_image} alt={hall.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <Building2 className="h-8 w-8" />
          </div>
        )}
        <Badge
          variant={hall.is_verified ? "default" : "secondary"}
          className="absolute right-2 top-2"
        >
          {hall.is_verified ? "Approved" : "Pending"}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-serif text-lg font-bold">{hall.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" /> {hall.city}, {hall.district}
        </p>
        <p className="mt-2 line-clamp-1 text-xs text-muted-foreground">{hall.address}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {screens.length ? (
            screens.map((s) => (
              <Badge key={s.id} variant="outline">{s.name} · {s.screen_type} · {s.capacity}</Badge>
            ))
          ) : (
            <Badge variant="outline">No screens yet</Badge>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            <Pencil className="mr-1 h-3.5 w-3.5" /> Edit
          </Button>
          <Button variant="ghost" size="sm" onClick={onDelete} disabled={deleting} className="text-destructive hover:text-destructive">
            {deleting ? <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" /> : <Trash2 className="mr-1 h-3.5 w-3.5" />}
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
