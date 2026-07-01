import { z } from "zod";

export const inboxParamsSchema = z.object({
  userId: z.string().min(1),
});

export type InboxParams = z.infer<typeof inboxParamsSchema>;