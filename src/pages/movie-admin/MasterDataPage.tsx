import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { extractApiErrorMessage } from "@/services/api";

interface Field {
  key: string;
  label: string;
  type?: "text" | "textarea" | "emoji";
  placeholder?: string;
}

interface MasterDataPageProps<T extends { id: number; name: string; is_active?: boolean }> {
  title: string;
  queryKey: string;
  listFn: (p?: Record<string, string>) => Promise<T[]>;
  createFn: (data: Partial<T>) => Promise<T>;
  updateFn: (id: number, data: Partial<T>) => Promise<T>;
  deleteFn: (id: number) => Promise<unknown>;
  fields?: Field[];
  parentSelector?: React.ReactNode;
}

export function MasterDataPage<T extends { id: number; name: string; is_active?: boolean }>({
  title, queryKey, listFn, createFn, updateFn, deleteFn, fields = [], parentSelector,
}: MasterDataPageProps<T>) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Partial<T> | null>(null);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<Partial<T>>({});

  const { data: items = [], isLoading } = useQuery({ queryKey: [queryKey], queryFn: () => listFn() });

  const createMut = useMutation({
    mutationFn: () => createFn(draft),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      setDraft({}); setAdding(false);
      toast.success(`${title} created`);
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const updateMut = useMutation({
    mutationFn: () => updateFn((editing as T).id, editing!),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      setEditing(null);
      toast.success(`${title} updated`);
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const deleteMut = useMutation({
    mutationFn: (id: number) => deleteFn(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      toast.success(`${title} deleted`);
    },
    onError: (err) => toast.error(extractApiErrorMessage(err)),
  });

  const renderFields = (data: Partial<T>, onChange: (key: string, val: unknown) => void) =>
    fields.map((f) =>
      f.type === "textarea" ? (
        <div key={f.key} className="space-y-1">
          <Label className="text-xs text-muted-foreground">{f.label}</Label>
          <Textarea
            rows={2}
            value={(data as Record<string, string>)[f.key] ?? ""}
            onChange={(e) => onChange(f.key, e.target.value)}
            placeholder={f.placeholder}
            className="border-border bg-muted text-sm text-foreground"
          />
        </div>
      ) : (
        <div key={f.key} className="space-y-1">
          <Label className="text-xs text-muted-foreground">{f.label}</Label>
          <Input
            value={(data as Record<string, string>)[f.key] ?? ""}
            onChange={(e) => onChange(f.key, e.target.value)}
            placeholder={f.placeholder}
            className="border-border bg-muted text-sm text-foreground"
          />
        </div>
      ),
    );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{title}</h1>
            <p className="text-sm text-muted-foreground">{items.length} items</p>
          </div>
          <Button onClick={() => { setAdding(true); setDraft({}); }}
            className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" /> Add {title}
          </Button>
        </div>

        {/* Add form */}
        {adding && (
          <div className="rounded-xl border bg-card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">New {title}</h3>
            {parentSelector}
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Name *</Label>
              <Input
                value={(draft as Record<string, string>).name ?? ""}
                onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value } as Partial<T>))}
                className="border-border bg-muted text-foreground"
                placeholder={`${title} name...`}
              />
            </div>
            {renderFields(draft, (k, v) => setDraft((p) => ({ ...p, [k]: v } as Partial<T>)))}
            <div className="flex gap-3">
              <Button size="sm" className="bg-primary hover:bg-primary/90"
                disabled={createMut.isPending || !(draft as Record<string, string>).name}
                onClick={() => createMut.mutate()}>
                {createMut.isPending ? <Loader2 className="mr-2 h-3 w-3 animate-spin" /> : <Save className="mr-2 h-3 w-3" />}
                Save
              </Button>
              <Button size="sm" variant="ghost" className="text-muted-foreground"
                onClick={() => setAdding(false)}>
                <X className="mr-2 h-3 w-3" /> Cancel
              </Button>
            </div>
          </div>
        )}

        {/* List */}
        <div className="rounded-xl border bg-card overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground">
              No {title.toLowerCase()} yet. Click "Add {title}" to get started.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="border-b bg-background">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground">Name</th>
                  {fields.filter((f) => f.type !== "textarea").map((f) => (
                    <th key={f.key} className="hidden px-4 py-3 text-left text-xs font-medium uppercase text-muted-foreground md:table-cell">
                      {f.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-center text-xs font-medium uppercase text-muted-foreground">Active</th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item) => {
                  const isEditing = (editing as T | null)?.id === item.id;
                  return (
                    <tr key={item.id} className="hover:bg-muted/40">
                      <td className="px-4 py-3">
                        {isEditing ? (
                          <Input
                            value={(editing as Record<string, string>).name ?? ""}
                            onChange={(e) => setEditing((p) => ({ ...p!, name: e.target.value } as Partial<T>))}
                            className="h-7 border-border bg-muted text-foreground text-sm"
                          />
                        ) : (
                          <span className="font-medium text-foreground">{item.name}</span>
                        )}
                      </td>
                      {fields.filter((f) => f.type !== "textarea").map((f) => (
                        <td key={f.key} className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                          {isEditing ? (
                            <Input
                              value={(editing as Record<string, string>)[f.key] ?? ""}
                              onChange={(e) => setEditing((p) => ({ ...p!, [f.key]: e.target.value } as Partial<T>))}
                              className="h-7 border-border bg-muted text-foreground text-sm"
                            />
                          ) : (
                            (item as Record<string, string>)[f.key] ?? "—"
                          )}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center">
                        {isEditing ? (
                          <Switch
                            checked={(editing as Record<string, boolean>).is_active ?? true}
                            onCheckedChange={(v) => setEditing((p) => ({ ...p!, is_active: v } as Partial<T>))}
                          />
                        ) : (
                          <Badge className={item.is_active !== false ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" : "bg-muted text-muted-foreground"}>
                            {item.is_active !== false ? "Active" : "Inactive"}
                          </Badge>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1">
                          {isEditing ? (
                            <>
                              <Button size="sm" className="h-7 bg-primary hover:bg-primary/90 text-xs"
                                disabled={updateMut.isPending} onClick={() => updateMut.mutate()}>
                                {updateMut.isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                              </Button>
                              <Button size="sm" variant="ghost" className="h-7 text-muted-foreground"
                                onClick={() => setEditing(null)}>
                                <X className="h-3 w-3" />
                              </Button>
                            </>
                          ) : (
                            <>
                              <button onClick={() => setEditing({ ...item } as Partial<T>)}
                                className="rounded p-1.5 text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => confirm(`Delete "${item.name}"?`) && deleteMut.mutate(item.id)}
                                className="rounded p-1.5 text-muted-foreground hover:text-destructive transition-colors">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
