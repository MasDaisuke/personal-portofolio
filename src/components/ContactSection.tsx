"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  Mail,
  Phone,
  Globe,
  Check,
  Copy,
  MessageSquarePlus,
  Sparkles,
  ExternalLink,
  Camera,
  Briefcase,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import type { GuestbookNote } from "@/lib/portfolio-service";
import { cn } from "@/lib/utils";

interface ContactSectionProps {
  guestbook: GuestbookNote[];
  onGuestbookAdded: (note: GuestbookNote) => void;
}

const SERVICE_OPTIONS = [
  "Corporate / Editorial Photography",
  "Live Concert & Event Coverage",
  "Videography & Video Editing",
  "Poster & Graphic Design",
  "Graduation / Portrait Session",
  "Podcast Production & Social Media",
];

export function ContactSection({
  guestbook,
  onGuestbookAdded,
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Project Inquiry State
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Guestbook State
  const [gbName, setGbName] = useState("");
  const [gbRole, setGbRole] = useState("");
  const [gbNote, setGbNote] = useState("");
  const [gbLoading, setGbLoading] = useState(false);
  const [gbMessage, setGbMessage] = useState<string | null>(null);

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName,
          senderEmail,
          organization,
          serviceType,
          budgetRange,
          message,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error ?? "Gagal mengirim pesan. Periksa input Anda.",
        });
      } else {
        setFeedback({
          type: "success",
          text:
            data.message ??
            "Terima kasih! Brief proyek Anda berhasil dikirim.",
        });
        setSenderName("");
        setSenderEmail("");
        setOrganization("");
        setBudgetRange("");
        setMessage("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Koneksi terganggu. Silakan coba lagi atau hubungi via WhatsApp/Email.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleGuestbookSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGbLoading(true);
    setGbMessage(null);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: gbName,
          authorRole: gbRole,
          note: gbNote,
        }),
      });

      const data = (await res.json()) as {
        note?: GuestbookNote;
        error?: string;
      };

      if (!res.ok || !data.note) {
        setGbMessage(data.error ?? "Gagal menambahkan apresiasi.");
      } else {
        onGuestbookAdded(data.note);
        setGbName("");
        setGbRole("");
        setGbNote("");
        setGbMessage("Terima kasih atas apresiasinya!");
      }
    } catch {
      setGbMessage("Tidak dapat terhubung ke server.");
    } finally {
      setGbLoading(false);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
                <Sparkles className="h-3.5 w-3.5" />
                04 // Let&apos;s Connect & Collaborate
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Siap Mewujudkan{" "}
                <span className="text-gradient-blue">Visual Berikutnya?</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
                Tersedia untuk proyek dokumentasi korporat, konser, liputan
                event, fotografi wisuda, desain poster, hingga produksi video &
                podcast di Surabaya, Jakarta, maupun remote.
              </p>
            </div>

            {/* Quick Copy Cards */}
            <div className="space-y-3">
              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-300">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.contacts.email}`}
                      className="block truncate text-sm font-semibold text-white hover:text-sky-300"
                    >
                      {PROFILE.contacts.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contacts.email, "email")}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/20 bg-blue-950/60 px-2.5 py-1.5 font-mono text-[11px] text-sky-200 hover:border-sky-400/50 cursor-pointer"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      WhatsApp / Phone
                    </span>
                    <a
                      href={PROFILE.contacts.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm font-semibold text-white hover:text-sky-300"
                    >
                      {PROFILE.contacts.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("085730320773", "phone")}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/20 bg-blue-950/60 px-2.5 py-1.5 font-mono text-[11px] text-sky-200 hover:border-sky-400/50 cursor-pointer"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Matrix */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  name: "Instagram",
                  handle: "@rasendriyori",
                  href: PROFILE.contacts.instagram,
                  icon: Camera,
                },
                {
                  name: "Adobe Behance",
                  handle: "behance.net/rasendriyoi",
                  href: PROFILE.contacts.behance,
                  icon: Globe,
                },
                {
                  name: "LinkedIn",
                  handle: "in/rasendriyori",
                  href: PROFILE.contacts.linkedin,
                  icon: Briefcase,
                },
                {
                  name: "Art Portfolio",
                  handle: "wordpress archive",
                  href: PROFILE.contacts.wordpress,
                  icon: ExternalLink,
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass-panel glass-panel-hover rounded-xl p-3.5 flex items-center gap-3"
                  >
                    <Icon className="h-4.5 w-4.5 text-sky-400 shrink-0 group-hover:scale-110 transition-transform" />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white">
                        {social.name}
                      </div>
                      <div className="truncate font-mono text-[10px] text-slate-400">
                        {social.handle}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Supabase-backed Project Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleContactSubmit}
              className="hud-frame glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-sky-400/15 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                    DIRECT BRIEF TRANSMISSION
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    Kirim Brief Proyek / Booking
                  </h3>
                </div>
                <span className="hidden sm:inline-block rounded-lg border border-sky-400/20 bg-blue-950/60 px-2.5 py-1 font-mono text-[10px] text-sky-300">
                  SUPABASE SYNC
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="senderName"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    required
                    minLength={2}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-sky-400/20 bg-[#040c1b]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="senderEmail"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="senderEmail"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full rounded-xl border border-sky-400/20 bg-[#040c1b]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="organization"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Perusahaan / Organisasi
                  </label>
                  <input
                    id="organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Opsional (Mis: Corporate / EO / Komunitas)"
                    className="w-full rounded-xl border border-sky-400/20 bg-[#040c1b]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Kategori Layanan *
                  </label>
                  <select
                    id="serviceType"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full rounded-xl border border-sky-400/20 bg-[#040c1b] px-4 py-3 text-sm text-white focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#040c1b]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="budgetRange"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Estimasi Jadwal / Skala Proyek
                </label>
                <input
                  id="budgetRange"
                  type="text"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  placeholder="Misal: Event Surabaya bulan depan / Full-day corporate shoot"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040c1b]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Detail Brief Proyek *
                </label>
                <textarea
                  id="message"
                  required
                  minLength={10}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan konsep visual, kebutuhan output, tanggal, atau lokasi proyek Anda..."
                  className="w-full rounded-xl border border-sky-400/20 bg-[#040c1b]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20 resize-none"
                />
              </div>

              {feedback ? (
                <div
                  className={cn(
                    "rounded-xl border px-4 py-3 text-xs sm:text-sm",
                    feedback.type === "success"
                      ? "border-emerald-400/40 bg-emerald-500/12 text-emerald-200"
                      : "border-rose-400/40 bg-rose-500/12 text-rose-200"
                  )}
                >
                  {feedback.text}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(14,165,233,0.7)] transition-all hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Mengirim Transmisi..." : "Kirim Brief Kolaborasi"}
              </button>
            </form>
          </div>
        </div>

        {/* Interactive Visitor Appreciation / Guestbook Wall */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
                <MessageSquarePlus className="h-3.5 w-3.5" />
                COMMUNITY SIGNAL & ENDORSEMENTS
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                Apresiasi & Catatan Pengunjung
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {guestbook.length} catatan tersimpan
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {guestbook.slice(0, 6).map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-sky-400/15 bg-[#040c1b]/80 p-4 flex flex-col justify-between"
                >
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-200/90">
                    &ldquo;{item.note}&rdquo;
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-sky-400/10">
                    <div className="text-xs font-semibold text-sky-200">
                      {item.author_name}
                    </div>
                    {item.author_role ? (
                      <div className="font-mono text-[10px] text-slate-400">
                        {item.author_role}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleGuestbookSubmit}
              className="lg:col-span-5 rounded-2xl border border-sky-400/18 bg-[#030916]/90 p-5 space-y-3"
            >
              <div className="font-display text-sm font-bold text-white">
                Tinggalkan Apresiasi
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  minLength={2}
                  value={gbName}
                  onChange={(e) => setGbName(e.target.value)}
                  placeholder="Nama Anda *"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#050e20] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/55 focus:outline-none"
                />
                <input
                  type="text"
                  value={gbRole}
                  onChange={(e) => setGbRole(e.target.value)}
                  placeholder="Profesi / Instansi"
                  className="w-full rounded-xl border border-sky-400/20 bg-[#050e20] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/55 focus:outline-none"
                />
              </div>
              <textarea
                required
                minLength={4}
                maxLength={400}
                rows={3}
                value={gbNote}
                onChange={(e) => setGbNote(e.target.value)}
                placeholder="Tulis kesan atau apresiasi singkat terhadap karya Riyo..."
                className="w-full rounded-xl border border-sky-400/20 bg-[#050e20] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/55 focus:outline-none resize-none"
              />
              {gbMessage ? (
                <p className="text-xs text-sky-300">{gbMessage}</p>
              ) : null}
              <button
                type="submit"
                disabled={gbLoading}
                className="w-full rounded-xl border border-sky-400/40 bg-sky-500/15 py-2.5 text-xs font-semibold text-sky-100 hover:bg-sky-500/25 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {gbLoading ? "Menyimpan..." : "Publikasikan Apresiasi"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
