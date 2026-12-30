import { metric } from "@vercel/functions";
import { getSupabaseServerClient } from "@/lib/supabase/server";

interface ContactPayload {
  senderName?: string;
  senderEmail?: string;
  organization?: string;
  serviceType?: string;
  budgetRange?: string;
  message?: string;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function POST(request: Request) {
  const startedAt = performance.now();

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    metric("contact.inquiry.submitted", 1, { outcome: "invalid_json" });
    return Response.json(
      { error: "Format data permintaan tidak valid." },
      { status: 400 }
    );
  }

  const senderName = (body.senderName ?? "").trim();
  const senderEmail = (body.senderEmail ?? "").trim();
  const organization = (body.organization ?? "").trim() || null;
  const serviceType = (body.serviceType ?? "Photography & Visual Direction").trim();
  const budgetRange = (body.budgetRange ?? "").trim() || null;
  const message = (body.message ?? "").trim();

  if (senderName.length < 2 || senderName.length > 120) {
    metric("contact.inquiry.submitted", 1, { outcome: "validation_error" });
    return Response.json(
      { error: "Nama lengkap minimal 2 karakter." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(senderEmail)) {
    metric("contact.inquiry.submitted", 1, { outcome: "validation_error" });
    return Response.json(
      { error: "Masukkan alamat email yang valid." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    metric("contact.inquiry.submitted", 1, { outcome: "validation_error" });
    return Response.json(
      { error: "Deskripsi brief minimal 10 karakter." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    metric("contact.inquiry.submitted", 1, { outcome: "fallback" });
    metric("contact.inquiry.duration_ms", performance.now() - startedAt);
    return Response.json(
      {
        ok: true,
        persisted: false,
        message:
          "Pesan diterima dalam mode lokal. Hubungkan Supabase untuk penyimpanan cloud.",
      },
      { status: 201 }
    );
  }

  try {
    const { error } = await supabase.from("contact_inquiries").insert({
      sender_name: senderName,
      sender_email: senderEmail,
      organization,
      service_type: serviceType,
      budget_range: budgetRange,
      message,
      status: "new",
    });

    if (error) {
      metric("contact.inquiry.submitted", 1, { outcome: "error" });
      return Response.json(
        { error: "Gagal menyimpan pesan ke database. Silakan coba lagi." },
        { status: 500 }
      );
    }

    metric("contact.inquiry.submitted", 1, { outcome: "success" });
    return Response.json(
      {
        ok: true,
        persisted: true,
        message: "Brief proyek Anda berhasil terkirim dan tersimpan di database!",
      },
      { status: 201 }
    );
  } catch {
    metric("contact.inquiry.submitted", 1, { outcome: "error" });
    return Response.json(
      { error: "Terjadi kesalahan server saat mengirim pesan." },
      { status: 500 }
    );
  } finally {
    metric("contact.inquiry.duration_ms", performance.now() - startedAt);
  }
}
