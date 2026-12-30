import { metric } from "@vercel/functions";
import { getSupabaseServerClient } from "@/lib/supabase/server";

interface GuestbookPayload {
  authorName?: string;
  authorRole?: string;
  note?: string;
}

export async function POST(request: Request) {
  const startedAt = performance.now();

  let body: GuestbookPayload;
  try {
    body = (await request.json()) as GuestbookPayload;
  } catch {
    metric("guestbook.note.created", 1, { outcome: "invalid_json" });
    return Response.json(
      { error: "Payload catatan tidak valid." },
      { status: 400 }
    );
  }

  const authorName = (body.authorName ?? "").trim();
  const authorRole = (body.authorRole ?? "").trim() || null;
  const note = (body.note ?? "").trim();

  if (authorName.length < 2 || authorName.length > 80) {
    metric("guestbook.note.created", 1, { outcome: "validation_error" });
    return Response.json(
      { error: "Nama minimal 2 karakter." },
      { status: 400 }
    );
  }

  if (note.length < 4 || note.length > 400) {
    metric("guestbook.note.created", 1, { outcome: "validation_error" });
    return Response.json(
      { error: "Apresiasi / catatan harus antara 4 hingga 400 karakter." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    metric("guestbook.note.created", 1, { outcome: "fallback" });
    metric("guestbook.note.duration_ms", performance.now() - startedAt);
    return Response.json(
      {
        note: {
          id: `local-${Date.now()}`,
          author_name: authorName,
          author_role: authorRole,
          note,
          created_at: new Date().toISOString(),
        },
        persisted: false,
      },
      { status: 201 }
    );
  }

  try {
    const { data, error } = await supabase
      .from("guestbook_notes")
      .insert({
        author_name: authorName,
        author_role: authorRole,
        note,
        approved: true,
      })
      .select("id, author_name, author_role, note, created_at")
      .single();

    if (error || !data) {
      metric("guestbook.note.created", 1, { outcome: "error" });
      return Response.json(
        { error: "Gagal menyimpan apresiasi ke database." },
        { status: 500 }
      );
    }

    metric("guestbook.note.created", 1, { outcome: "success" });
    return Response.json({ note: data, persisted: true }, { status: 201 });
  } catch {
    metric("guestbook.note.created", 1, { outcome: "error" });
    return Response.json(
      { error: "Kesalahan server saat menyimpan catatan." },
      { status: 500 }
    );
  } finally {
    metric("guestbook.note.duration_ms", performance.now() - startedAt);
  }
}
