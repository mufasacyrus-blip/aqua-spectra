import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertSpecialist } from "@shared/schema";

export function useSpecialists() {
  return useQuery({
    queryKey: [api.specialists.list.path],
    queryFn: async () => {
      const res = await fetch(api.specialists.list.path);
      if (!res.ok) throw new Error("Failed to fetch specialists");
      return api.specialists.list.responses[200].parse(await res.json());
    },
  });
}

export function useSpecialist(id: number) {
  return useQuery({
    queryKey: [api.specialists.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.specialists.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch specialist");
      return api.specialists.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateSpecialist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSpecialist) => {
      const validated = api.specialists.create.input.parse(data);
      const res = await fetch(api.specialists.create.path, {
        method: api.specialists.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.specialists.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create specialist profile");
      }
      return api.specialists.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.specialists.list.path] });
    },
  });
}
