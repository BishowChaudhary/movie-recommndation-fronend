import { useState } from "react";
import { useRoute } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building, CheckCircle, FileText, Loader2, Mail, MapPin,
  Phone, User, XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  adminHallersAPI, adminHallsAPI, type AdminHall, type HallerProfile,
} from "@/services/adminApi";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { extractApiErrorMessage } from "@/services/api";

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  APPROVED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  REJECTED: "bg-destructive/10 text-destructive",
  SUSPENDED: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  NEED_MORE_INFO: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
};

function ApprovalActions({
  id, onAction, type,
}: { id: number; onAction: (action: string, note: string) => void; type: "haller" | "hall" }) {
  const [note, setNote] = useState("");
  const [action, setAction] = useState("APPROVE");

  return (
    <div className="space-y-3 rounded-lg border bg-muted/50 p-4">
      <h3 className="text-sm font-semibold text-foreground">Take Action</h3>
      <Select value={action} onValueChange={setAction}>
        <SelectTrigger className="border-border bg-muted text-foreground">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="border-border bg-card">
          <SelectItem value="APPROVE">Approve</SelectItem>
          <SelectItem value="REJECT">Reject</SelectItem>
          <SelectItem value="NEED_MORE_INFO">Need More Info</SelectItem>
          <SelectItem value="SUSPEND">Suspend</SelectItem>
        </SelectContent>
      </Select>
      <Textarea
        rows={2}
        placeholder="Admin note (optional)..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="border-border bg-muted text-foreground text-sm"
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          className={action === "APPROVE" ? "bg-green-700 hover:bg-green-800" : action === "REJECT" ? "bg-destructive hover:bg-destructive/90" : "bg-blue-700 hover:bg-blue-800"}
          onClick={() => onAction(action, note)}
        >
          {action === "APPROVE" ? <CheckCircle className="mr-2 h-3 w-3" /> : <XCircle className="mr-2 h-3 w-3" />}
          Confirm {action.replace("_", " ")}
        </Button>
      </div>
    </div>
  );
}

// ── Haller List ───────────────────────────────────────────────────────────────

export function AdminHallerList({ statusFilter }: { statusFilter: string }) {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<HallerProfile | null>(null);

  const { data: hallers = [], isLoading } = useQuery({
    queryKey: ["admin-hallers", statusFilter],
    queryFn: () => adminHallersAPI.list(statusFilter),
  });

  const actionMut = useMutation({
    mutationFn: ({ id, action, note }: { id: number; action: string; note: string }) =>
      adminHallersAPI.action(id, action, note),
    onSuccess: (updated) => {
      qc.invalidateQueries({ queryKey: ["admin-hallers"] });
      setSelected(updated);
      toast.success(`Haller ${updated.application_status.toLowerCase()}`);
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {statusFilter === "PENDING" ? "Pending" : statusFilter === "APPROVED" ? "Approved" : "Rejected"} Haller Applications
          </h1>
          <p className="text-sm text-muted-foreground">{hallers.length} applications</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
          {/* List */}
          <div className="space-y-3">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : hallers.length === 0 ? (
              <div className="rounded-xl border bg-card py-12 text-center text-muted-foreground">
                No {statusFilter.toLowerCase()} applications
              </div>
            ) : (
              hallers.map((haller) => (
                <button
                  key={haller.id}
                  onClick={() => setSelected(haller)}
                  className={`w-full rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary/50 ${selected?.id === haller.id ? "border-primary" : "border-border"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">{haller.user_name}</p>
                      <p className="text-xs text-muted-foreground">{haller.business_name ?? "No business name"}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{haller.user_email}</span>
                        {haller.user_phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{haller.user_phone}</span>}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {haller.hall_count} hall(s) · Submitted {new Date(haller.submitted_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge className={`shrink-0 text-xs ${STATUS_COLORS[haller.application_status]}`}>
                      {haller.application_status}
                    </Badge>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Detail panel */}
          {selected && (
            <div className="rounded-xl border bg-card p-5 space-y-4 h-fit sticky top-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{selected.user_name}</p>
                  <Badge className={`text-xs ${STATUS_COLORS[selected.application_status]}`}>
                    {selected.application_status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {selected.business_name && (
                  <p className="flex items-center gap-2 text-foreground">
                    <Building className="h-4 w-4 text-muted-foreground" /> {selected.business_name}
                  </p>
                )}
                <p className="flex items-center gap-2 text-foreground">
                  <Mail className="h-4 w-4 text-muted-foreground" /> {selected.user_email}
                </p>
                {selected.contact_phone && (
                  <p className="flex items-center gap-2 text-foreground">
                    <Phone className="h-4 w-4 text-muted-foreground" /> {selected.contact_phone}
                  </p>
                )}
                {selected.pan_number && (
                  <p className="text-muted-foreground">PAN: {selected.pan_number}</p>
                )}
                {selected.registration_number && (
                  <p className="text-muted-foreground">Reg: {selected.registration_number}</p>
                )}
              </div>

              {selected.documents.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium text-muted-foreground">Documents</p>
                  <div className="space-y-1">
                    {selected.documents.map((doc) => (
                      <a key={doc.id} href={doc.file} target="_blank" rel="noreferrer"
                        className="flex items-center gap-2 text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                        <FileText className="h-3 w-3" />
                        {doc.doc_type} {doc.description && `— ${doc.description}`}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {selected.admin_note && (
                <div className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Admin Note: </span>
                  {selected.admin_note}
                </div>
              )}

              <ApprovalActions
                id={selected.id}
                type="haller"
                onAction={(action, note) =>
                  actionMut.mutate({ id: selected.id, action, note })
                }
              />
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminHallersPending() { return <AdminHallerList statusFilter="PENDING" />; }
export function AdminHallersApproved() { return <AdminHallerList statusFilter="APPROVED" />; }
export function AdminHallersRejected() { return <AdminHallerList statusFilter="REJECTED" />; }

// ── Hall List ─────────────────────────────────────────────────────────────────

export function AdminHallList({ approvalStatus }: { approvalStatus: string }) {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<AdminHall | null>(null);

  const { data: halls = [], isLoading } = useQuery({
    queryKey: ["admin-halls", approvalStatus],
    queryFn: () => adminHallsAPI.list(approvalStatus),
  });

  const actionMut = useMutation({
    mutationFn: ({ id, action, note }: { id: number; action: string; note: string }) =>
      adminHallsAPI.action(id, action, note),
    onSuccess: (updated) => {
      qc.invalidateQueries({ queryKey: ["admin-halls"] });
      setSelected(updated);
      toast.success(`Hall ${updated.approval_status.toLowerCase()}`);
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {approvalStatus === "PENDING" ? "Pending" : "Approved"} Halls
          </h1>
          <p className="text-sm text-muted-foreground">{halls.length} halls</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
          <div className="space-y-3">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : halls.length === 0 ? (
              <div className="rounded-xl border bg-card py-12 text-center text-muted-foreground">
                No {approvalStatus.toLowerCase()} halls
              </div>
            ) : (
              halls.map((hall) => (
                <button
                  key={hall.id}
                  onClick={() => setSelected(hall)}
                  className={`w-full rounded-xl border bg-card p-4 text-left transition-colors hover:border-primary/50 ${selected?.id === hall.id ? "border-primary" : "border-border"}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">{hall.name}</p>
                      <p className="text-xs text-muted-foreground">Owner: {hall.owner_name}</p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {hall.city}, {hall.district}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {hall.screen_count} screen(s) · {hall.show_count} show(s)
                      </p>
                    </div>
                    <Badge className={`shrink-0 text-xs ${STATUS_COLORS[hall.approval_status]}`}>
                      {hall.approval_status}
                    </Badge>
                  </div>
                </button>
              ))
            )}
          </div>

          {selected && (
            <div className="rounded-xl border bg-card p-5 space-y-4 h-fit sticky top-6">
              <div>
                <p className="text-lg font-semibold text-foreground">{selected.name}</p>
                <Badge className={`text-xs ${STATUS_COLORS[selected.approval_status]}`}>
                  {selected.approval_status}
                </Badge>
              </div>

              <div className="space-y-2 text-sm">
                <p className="text-foreground"><span className="text-muted-foreground">Owner: </span>{selected.owner_name}</p>
                <p className="text-foreground"><span className="text-muted-foreground">Email: </span>{selected.owner_email}</p>
                <p className="text-foreground"><span className="text-muted-foreground">Phone: </span>{selected.phone}</p>
                <p className="text-foreground"><span className="text-muted-foreground">Address: </span>{selected.address}</p>
                <p className="text-foreground">
                  <span className="text-muted-foreground">Location: </span>
                  {selected.city}, {selected.district}, {selected.province}
                </p>
                {selected.google_place_name && (
                  <p className="text-foreground">
                    <span className="text-muted-foreground">Google Place: </span>{selected.google_place_name}
                  </p>
                )}
                <p className="text-foreground">
                  <span className="text-muted-foreground">Coordinates: </span>
                  {selected.latitude}, {selected.longitude}
                </p>
              </div>

              {selected.admin_note && (
                <div className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Admin Note: </span>
                  {selected.admin_note}
                </div>
              )}

              <ApprovalActions
                id={selected.id}
                type="hall"
                onAction={(action, note) =>
                  actionMut.mutate({ id: selected.id, action, note })
                }
              />
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export function AdminHallsPending() { return <AdminHallList approvalStatus="PENDING" />; }
export function AdminHallsApproved() { return <AdminHallList approvalStatus="APPROVED" />; }
