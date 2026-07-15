import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, ArrowRight, Loader2, Lock, Plus, ScreenShare, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { HallerLayout } from "@/components/haller/HallerLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Field, NumberField, Select } from "@/pages/haller/_fields";
import { extractApiErrorMessage, hallerAPI } from "@/services/api";

const SCREEN_TYPES = ["2D", "3D", "DOLBY", "IMAX", "VIP"] as const;

export default function HallerScreens() {
  const queryClient = useQueryClient();
  const [hall, setHall] = useState("");
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState(80);
  const [screenType, setScreenType] = useState<(typeof SCREEN_TYPES)[number]>("2D");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Screens · Haller Dashboard";
  }, []);

  const { data: dashboard } = useQuery({ queryKey: ["haller-dashboard"], queryFn: hallerAPI.dashboard });
  const { data: halls = [] } = useQuery({ queryKey: ["haller-halls"], queryFn: hallerAPI.halls });
  const { data: screens = [], isLoading } = useQuery({ queryKey: ["haller-screens"], queryFn: hallerAPI.screens });

  const isApproved = dashboard?.application_status === "APPROVED";

  const createMutation = useMutation({
    mutationFn: hallerAPI.createScreen,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-screens"] });
      queryClient.invalidateQueries({ queryKey: ["haller-dashboard"] });
      setName("");
      toast.success("Screen added");
    },
    onError: (err) => setError(extractApiErrorMessage(err)),
  });

  const deleteMutation = useMutation({
    mutationFn: hallerAPI.deleteScreen,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["haller-screens"] });
      queryClient.invalidateQueries({ queryKey: ["haller-dashboard"] });
      toast.success("Screen removed");
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!hall || !name) {
      setError("Select a hall and enter a screen name.");
      return;
    }
    createMutation.mutate({ hall: Number(hall), name, capacity, screen_type: screenType });
  };

  if (!isApproved) {
    return (
      <HallerLayout title="Screens" subtitle="Define rooms & seating">
        <ApprovalGate />
      </HallerLayout>
    );
  }

  return (
    <HallerLayout title="Screens" subtitle="Define rooms & seating for your halls">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,420px)_1fr]">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 flex items-center gap-2 font-serif text-xl font-bold">
            <ScreenShare className="h-5 w-5" /> Add screen
          </h2>
          {error && (
            <div className="mb-4 flex gap-2 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}
          <form onSubmit={submit} className="space-y-4">
            <Select label="Hall" value={hall} onChange={setHall} options={halls.map((h) => ({ value: h.id, label: h.name }))} />
            <Field label="Screen / room name" value={name} onChange={setName} placeholder="Screen 1" />
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberField label="Capacity" value={capacity} min={1} onChange={setCapacity} />
              <div className="space-y-1.5">
                <Label>Type</Label>
                <select
                  value={screenType}
                  onChange={(e) => setScreenType(e.target.value as typeof screenType)}
                  className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                >
                  {SCREEN_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <Button type="submit" disabled={createMutation.isPending} className="w-full">
              {createMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
              Add screen
            </Button>
          </form>
        </section>

        <section>
          {isLoading ? (
            <div className="flex items-center justify-center py-24"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : screens.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card p-10 text-center text-muted-foreground">
              <ScreenShare className="mx-auto mb-3 h-8 w-8" />
              <p className="font-medium">No screens yet</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {screens.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl border bg-card p-4">
                  <div>
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.hall_name}</p>
                    <div className="mt-2 flex gap-1.5">
                      <Badge variant="outline">{s.screen_type}</Badge>
                      <Badge variant="secondary">{s.capacity} seats</Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    onClick={() => { if (confirm(`Delete screen "${s.name}"?`)) deleteMutation.mutate(s.id); }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </HallerLayout>
  );
}

export function ApprovalGate() {
  return (
    <div className="rounded-xl border border-dashed bg-card p-10 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
        <Lock className="h-6 w-6 text-muted-foreground" />
      </div>
      <h2 className="font-serif text-xl font-bold">Locked until approval</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Screens and movie shows unlock once a super admin approves your KYC application.
      </p>
      <Button asChild className="mt-5">
        <Link href="/haller/application">Complete application <ArrowRight className="ml-1 h-4 w-4" /></Link>
      </Button>
    </div>
  );
}
