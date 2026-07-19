import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  adminCategoriesAPI, adminGenresAPI, adminLanguagesAPI,
  adminMoodsAPI, adminMovieTypesAPI, adminSubCategoriesAPI,
} from "@/services/adminApi";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MasterDataPage } from "./MasterDataPage";

// ── Genres ────────────────────────────────────────────────────────────────────

export function AdminGenres() {
  return (
    <MasterDataPage
      title="Genre"
      queryKey="admin-genres"
      listFn={adminGenresAPI.list}
      createFn={adminGenresAPI.create}
      updateFn={adminGenresAPI.update}
      deleteFn={adminGenresAPI.delete}
      fields={[
        { key: "icon", label: "Icon / Emoji", placeholder: "🎭" },
        { key: "description", label: "Description", type: "textarea" },
      ]}
    />
  );
}

// ── Moods ─────────────────────────────────────────────────────────────────────

export function AdminMoods() {
  return (
    <MasterDataPage
      title="Mood"
      queryKey="admin-moods"
      listFn={adminMoodsAPI.list}
      createFn={adminMoodsAPI.create}
      updateFn={adminMoodsAPI.update}
      deleteFn={adminMoodsAPI.delete}
      fields={[
        { key: "emoji_or_icon", label: "Emoji", placeholder: "😂" },
        { key: "description", label: "Description", type: "textarea" },
      ]}
    />
  );
}

// ── Movie Types ───────────────────────────────────────────────────────────────

export function AdminMovieTypes() {
  return (
    <MasterDataPage
      title="Movie Type"
      queryKey="admin-movie-types"
      listFn={adminMovieTypesAPI.list}
      createFn={adminMovieTypesAPI.create}
      updateFn={adminMovieTypesAPI.update}
      deleteFn={adminMovieTypesAPI.delete}
      fields={[{ key: "description", label: "Description", type: "textarea" }]}
    />
  );
}

// ── Languages ─────────────────────────────────────────────────────────────────

export function AdminLanguages() {
  return (
    <MasterDataPage
      title="Language"
      queryKey="admin-languages"
      listFn={adminLanguagesAPI.list}
      createFn={adminLanguagesAPI.create}
      updateFn={adminLanguagesAPI.update}
      deleteFn={adminLanguagesAPI.delete}
    />
  );
}

// ── Categories ────────────────────────────────────────────────────────────────

export function AdminCategories() {
  return (
    <MasterDataPage
      title="Category"
      queryKey="admin-categories"
      listFn={adminCategoriesAPI.list}
      createFn={adminCategoriesAPI.create}
      updateFn={adminCategoriesAPI.update}
      deleteFn={adminCategoriesAPI.delete}
      fields={[
        { key: "icon", label: "Icon", placeholder: "🎭" },
        { key: "description", label: "Description", type: "textarea" },
      ]}
    />
  );
}

// ── Subcategories ─────────────────────────────────────────────────────────────

export function AdminSubCategories() {
  const [categoryId, setCategoryId] = useState<string>("");
  const { data: categories = [] } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: adminCategoriesAPI.list,
  });

  const ParentSelector = (
    <div className="space-y-1">
      <Label className="text-xs text-muted-foreground">Category *</Label>
      <Select value={categoryId} onValueChange={setCategoryId}>
        <SelectTrigger className="border-border bg-muted text-foreground">
          <SelectValue placeholder="Select category" />
        </SelectTrigger>
        <SelectContent className="border-border bg-card">
          {categories.map((c) => (
            <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <MasterDataPage
      title="Subcategory"
      queryKey={`admin-subcategories-${categoryId}`}
      listFn={() =>
        adminSubCategoriesAPI.list(categoryId ? { category: categoryId } : undefined)
      }
      createFn={(data) =>
        adminSubCategoriesAPI.create({ ...data, category: Number(categoryId) } as never)
      }
      updateFn={adminSubCategoriesAPI.update}
      deleteFn={adminSubCategoriesAPI.delete}
      fields={[{ key: "description", label: "Description", type: "textarea" }]}
      parentSelector={ParentSelector}
    />
  );
}
