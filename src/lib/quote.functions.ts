import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(200),
  town: z.string().trim().min(1).max(80),
  project_type: z.string().trim().min(1).max(80),
  budget: z.string().trim().max(60).optional(),
  message: z.string().trim().min(1).max(4000),
});

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => {
    if (!(d instanceof FormData)) throw new Error("Invalid form");
    const get = (k: string) => { const v = d.get(k); return typeof v === "string" ? v : ""; };
    const budget = get("budget");
    const fields = schema.parse({
      name: get("name"), phone: get("phone"), email: get("email"), town: get("town"),
      project_type: get("project_type"), message: get("message"), ...(budget ? { budget } : {}),
    });
    const photo = d.get("photo");
    const file = photo instanceof File && photo.size > 0 ? photo : null;
    if (file && (file.size > 10 * 1024 * 1024 || !file.type.startsWith("image/"))) throw new Error("Photo must be an image under 10MB");
    return { fields, file };
  })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let photo_path: string | null = null;
    if (data.file) {
      const ext = (data.file.name.split(".").pop() ?? "jpg").replace(/[^a-z0-9]/gi, "").slice(0, 5) || "jpg";
      const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabaseAdmin.storage.from("quote-photos").upload(path, data.file, { contentType: data.file.type });
      if (error) console.error("photo upload failed", error.message); else photo_path = path;
    }
    const { error } = await supabaseAdmin.from("quote_requests").insert({ ...data.fields, budget: data.fields.budget ?? null, photo_path });
    if (error) { console.error("quote insert failed", error.message); return { ok: false as const }; }
    return { ok: true as const };
  });
