import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertWaterTest } from "@shared/schema";

export function useWaterTests() {
  return useQuery({
    queryKey: [api.waterTests.list.path],
    queryFn: async () => {
      const res = await fetch(api.waterTests.list.path);
      if (!res.ok) throw new Error("Failed to fetch water tests");
      return api.waterTests.list.responses[200].parse(await res.json());
    },
  });
}

export function useWaterTest(id: number) {
  return useQuery({
    queryKey: [api.waterTests.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.waterTests.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch water test");
      return api.waterTests.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateWaterTest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertWaterTest) => {
      const validated = api.waterTests.create.input.parse(data);
      const res = await fetch(api.waterTests.create.path, {
        method: api.waterTests.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.waterTests.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to save water test");
      }
      return api.waterTests.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.waterTests.list.path] });
    },
  });
}
