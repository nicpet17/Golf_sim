
import { z } from "zod";
import { insertUserSchema, insertAnnouncementSchema, announcements } from "./schema";

export const api = {
  announcements: {
    list: {
      method: "GET" as const,
      path: "/api/announcements" as const,
      responses: {
        200: z.array(z.custom<typeof announcements.$inferSelect>()),
      },
    },
  },
};
