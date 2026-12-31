"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { ENQUIRY_TYPES, submitEnquiry } from "@/lib/enquiry";

const EMPTY = { name: "", email: "", phone: "", type: "admission", subject: "", message: "" };

export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");
  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (status === "done") setStatus("idle");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setError("");
    setStatus("sending");
    const message = await submitEnquiry(form);
    setError(message);
    setStatus(message ? "idle" : "done");
    if (!message) setForm(EMPTY);
  };

  const input = "w-full rounded-xl border border-ink/[0.07] bg-white px-4 py-3 text-ink outline-none transition focus:border-saffron";

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-ink">Your name *</span>
          <input required maxLength={100} autoComplete="name" value={form.name} onChange={set("name")} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-ink">Mobile number *</span>
          <input required type="tel" maxLength={16} autoComplete="tel" value={form.phone} onChange={set("phone")} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-ink">Email *</span>
          <input required type="email" maxLength={100} autoComplete="email" value={form.email} onChange={set("email")} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-ink">Enquiry type</span>
          <select value={form.type} onChange={set("type")} className={input}>
            {ENQUIRY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-ink">Subject</span>
        <input maxLength={255} value={form.subject} onChange={set("subject")} className={input} />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold text-ink">Message *</span>
        <textarea required rows={5} value={form.message} onChange={set("message")} className={input} />
      </label>
      <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 font-bold text-white shadow-lg transition hover:bg-saffron disabled:opacity-60">
        <Send className="h-4 w-4" /> {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      {status === "done" && <p role="status" className="text-sm font-semibold text-green-700">Thank you! Your enquiry has been received. We will contact you soon.</p>}
    </form>
  );
}
