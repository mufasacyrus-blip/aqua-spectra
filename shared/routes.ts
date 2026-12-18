import { z } from "zod";
import { insertSpecialistSchema, specialists, insertWaterTestSchema, waterTests } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  specialists: {
    list: {
      method: "GET" as const,
      path: "/api/specialists",
      input: z.object({
        search: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof specialists.$inferSelect>()),
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/specialists",
      input: insertSpecialistSchema,
      responses: {
        201: z.custom<typeof specialists.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/specialists/:id",
      responses: {
        200: z.custom<typeof specialists.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  waterTests: {
    list: {
      method: "GET" as const,
      path: "/api/water-tests",
      responses: {
        200: z.array(z.custom<typeof waterTests.$inferSelect>()),
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/water-tests",
      input: insertWaterTestSchema,
      responses: {
        201: z.custom<typeof waterTests.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/water-tests/:id",
      responses: {
        200: z.custom<typeof waterTests.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
