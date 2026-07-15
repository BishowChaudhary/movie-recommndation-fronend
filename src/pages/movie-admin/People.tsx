import {
  adminCastAPI, adminDirectorsAPI, adminProducersAPI, adminWritersAPI,
} from "@/services/adminApi";
import { MasterDataPage } from "./MasterDataPage";

const PERSON_FIELDS = [
  { key: "nationality", label: "Nationality", placeholder: "Nepali" },
  { key: "known_for", label: "Known For", placeholder: "Kabaddi, Pashupati Prasad..." },
  { key: "bio", label: "Bio", type: "textarea" as const },
];

export function AdminCast() {
  return (
    <MasterDataPage
      title="Cast"
      queryKey="admin-cast"
      listFn={adminCastAPI.list}
      createFn={adminCastAPI.create}
      updateFn={adminCastAPI.update}
      deleteFn={adminCastAPI.delete}
      fields={[
        ...PERSON_FIELDS,
        { key: "facebook_url", label: "Facebook URL" },
        { key: "instagram_url", label: "Instagram URL" },
        { key: "imdb_url", label: "IMDb URL" },
      ]}
    />
  );
}

export function AdminDirectors() {
  return (
    <MasterDataPage
      title="Director"
      queryKey="admin-directors"
      listFn={adminDirectorsAPI.list}
      createFn={adminDirectorsAPI.create}
      updateFn={adminDirectorsAPI.update}
      deleteFn={adminDirectorsAPI.delete}
      fields={PERSON_FIELDS}
    />
  );
}

export function AdminProducers() {
  return (
    <MasterDataPage
      title="Producer"
      queryKey="admin-producers"
      listFn={adminProducersAPI.list}
      createFn={adminProducersAPI.create}
      updateFn={adminProducersAPI.update}
      deleteFn={adminProducersAPI.delete}
      fields={[
        { key: "company_name", label: "Company Name" },
        { key: "bio", label: "Bio", type: "textarea" as const },
      ]}
    />
  );
}

export function AdminWriters() {
  return (
    <MasterDataPage
      title="Writer"
      queryKey="admin-writers"
      listFn={adminWritersAPI.list}
      createFn={adminWritersAPI.create}
      updateFn={adminWritersAPI.update}
      deleteFn={adminWritersAPI.delete}
      fields={[{ key: "bio", label: "Bio", type: "textarea" as const }]}
    />
  );
}
