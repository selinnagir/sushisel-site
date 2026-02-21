import { z } from "zod";

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "name_required").max(80, "name_too_long"),
  phone: z.string().trim().min(8, "phone_required").max(30, "phone_invalid"),
  date: z.string().trim().min(4, "date_required"), // YYYY-MM-DD
  time: z.string().trim().min(3, "time_required"), // HH:mm
  people: z.coerce.number().int().min(1, "people_min").max(20, "people_max"),
  note: z.string().trim().max(500, "note_too_long").optional().or(z.literal("")),
});
