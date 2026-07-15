import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  extractApiErrorMessage,
  hallerAPI,
  type HallerApplicationStatus,
  type HallerDocumentType,
  type HallerProfilePayload,
} from "@/services/api";

const DOC_TYPES: { value: HallerDocumentType; label: string }[] = [
  { value: "PAN_CARD", label: "PAN Card" },
  { value: "REGISTRATION", label: "Business Registration" },
  { value: "CITIZENSHIP", label: "Citizenship" },
  { value: "HALL_PHOTO", label: "Hall Photo" },
  { value: "OTHER", label: "Other" },
];

const STATUS_META: Record<
  HallerApplicationStatus,
  { label: string; tone: string; icon: typeof Clock; blurb: string }
> = {
  PENDING: {
    label: "Pending review",
    tone: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    icon: Clock,
    blurb: "Your application is submitted. An admin will review it shortly.",
  },
  APPROVED: {
    label: "Approved",
    tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    icon: CheckCircle2,
    blurb: "You're verified. You can now add halls, screens and showtimes below.",
  },
  REJECTED: {
    label: "Rejected",
    tone: "border-destructive/40 bg-destructive/10 text-destructive",
    icon: ShieldAlert,
    blurb: "Your application was rejected. Update your details and resubmit.",
  },
  SUSPENDED: {
    label: "Suspended",
    tone: "border-destructive/40 bg-destructive/10 text-destructive",
    icon: ShieldAlert,
    blurb: "Your account is suspended. Contact support for details.",
  },
  NEED_MORE_INFO: {
    label: "More info needed",
    tone: "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400",
    icon: AlertCircle,
    blurb: "The admin needs more information. Update your details and resubmit.",
  },
};

/**
 * Hall-owner KYC application: business details + document upload, with a live
 * status banner. While the application is not APPROVED, this is the gate that
 * blocks hall management (the parent hides those sections).
 */
export function HallerKyc() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<HallerProfilePayload>({});
  const [hydrated, setHydrated] = useState(false);
  const [docType, setDocType] = useState<HallerDocumentType>("PAN_CARD");
  const [docDescription, setDocDescription] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["haller-profile"],
    queryFn: hallerAPI.profile,
  });

  const { data: documents = [] } = useQuery({
    queryKey: ["haller-documents"],
    queryFn: hallerAPI.documents,
  });

  // Seed the editable form once, from the server value.
  useEffect(() => {
    if (profile && !hydrated) {
      setForm({
        business_name: profile.business_name || "",
        business_address: profile.business_address || "",
        pan_number: profile.pan_number || "",
        registration_number: profile.registration_number || "",
        contact_phone: profile.contact_phone || "",
        contact_email: profile.contact_email || "",
        website: profile.website || "",
      });
      setHydrated(true);
    }
  }, [profile, hydrated]);

  const saveMutation = useMutation({
    mutationFn: hallerAPI.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-profile"] });
      queryClient.invalidateQueries({ queryKey: ["haller-dashboard"] });
      toast.success("Application saved");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const uploadMutation = useMutation({
    mutationFn: hallerAPI.uploadDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-documents"] });
      setDocDescription("");
      if (fileRef.current) fileRef.current.value = "";
      toast.success("Document uploaded");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: hallerAPI.deleteDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-documents"] });
      toast.success("Document removed");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 rounded-lg border bg-card p-6 text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading your application…
      </div>
    );
  }

  const status = profile?.application_status ?? "PENDING";
  const meta = STATUS_META[status];
  const StatusIcon = meta.icon;
  const isApproved = status === "APPROVED";

  const set = (key: keyof HallerProfilePayload) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    saveMutation.mutate(form);
  };

  const handleUpload = (event: React.FormEvent) => {
    event.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) {
      toast.error("Choose a file to upload");
      return;
    }
    uploadMutation.mutate({ doc_type: docType, file, description: docDescription || undefined });
  };

  return (
    <section className="space-y-5">
      {/* Status banner */}
      <div className={`flex items-start gap-3 rounded-lg border p-4 ${meta.tone}`}>
        <StatusIcon className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Application status:</span>
            <Badge variant="outline" className="border-current">{meta.label}</Badge>
          </div>
          <p className="text-sm opacity-90">{meta.blurb}</p>
          {profile?.admin_note && (
            <p className="mt-1 text-sm font-medium">Admin note: {profile.admin_note}</p>
          )}
        </div>
      </div>

      {!isApproved && (
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          {/* KYC business details */}
          <form onSubmit={handleSave} className="space-y-4 rounded-lg border bg-card p-5">
            <h3 className="font-serif text-xl font-bold">Business / KYC details</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <FieldInput label="Business name" value={form.business_name || ""} onChange={set("business_name")} />
              <FieldInput label="PAN number" value={form.pan_number || ""} onChange={set("pan_number")} />
              <FieldInput label="Registration number" value={form.registration_number || ""} onChange={set("registration_number")} />
              <FieldInput label="Contact phone" value={form.contact_phone || ""} onChange={set("contact_phone")} />
              <FieldInput label="Contact email" type="email" value={form.contact_email || ""} onChange={set("contact_email")} />
              <FieldInput label="Website" value={form.website || ""} onChange={set("website")} />
            </div>
            <div className="space-y-2">
              <Label>Business address</Label>
              <Textarea value={form.business_address || ""} onChange={set("business_address")} placeholder="Street, city, district" />
            </div>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {status === "REJECTED" || status === "NEED_MORE_INFO" ? "Save & resubmit" : "Save application"}
            </Button>
          </form>

          {/* Document upload */}
          <div className="space-y-4 rounded-lg border bg-card p-5">
            <h3 className="font-serif text-xl font-bold">Verification documents</h3>
            <form onSubmit={handleUpload} className="space-y-3">
              <div className="space-y-2">
                <Label>Document type</Label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value as HallerDocumentType)}
                  className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                >
                  {DOC_TYPES.map((d) => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>File (image or PDF)</Label>
                <Input ref={fileRef} type="file" accept="image/*,application/pdf" />
              </div>
              <div className="space-y-2">
                <Label>Description (optional)</Label>
                <Input value={docDescription} onChange={(e) => setDocDescription(e.target.value)} />
              </div>
              <Button type="submit" variant="outline" disabled={uploadMutation.isPending}>
                {uploadMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                Upload document
              </Button>
            </form>

            <div className="space-y-2">
              {documents.length === 0 && (
                <p className="text-sm text-muted-foreground">No documents uploaded yet.</p>
              )}
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between gap-3 rounded-md border bg-background p-2.5 text-sm">
                  <a href={doc.file} target="_blank" rel="noreferrer" className="flex items-center gap-2 truncate hover:underline">
                    <FileText className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">
                      {DOC_TYPES.find((d) => d.value === doc.doc_type)?.label ?? doc.doc_type}
                      {doc.description ? ` — ${doc.description}` : ""}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(doc.id)}
                    className="text-muted-foreground hover:text-destructive"
                    aria-label="Delete document"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function FieldInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input type={type} value={value} onChange={onChange} />
    </div>
  );
}
