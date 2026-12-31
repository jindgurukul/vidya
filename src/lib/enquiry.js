// Website enquiries go to the shared school API and are managed in the
// jindgurukul admin panel. DEPARTMENT must match the key used there.
const API_URL = (process.env.NEXT_PUBLIC_BASE_API_URL || "https://api.jindgurukul.in/v1").replace(/\/+$/, "");
const DEPARTMENT = "jind-vidyapeeth";

export const ENQUIRY_TYPES = [
  { value: "admission", label: "Admission" },
  { value: "general", label: "General" },
  { value: "other", label: "Other" },
];

// Last 10 digits, so "+91 98765 43210" and "098765-43210" both work
const phoneDigits = (phone) => phone.replace(/\D/g, "").slice(-10);

// The API saves only these fields. Anything else a form collects is added to
// the message as "Label: value" lines, so it is never lost.
const API_FIELDS = ["name", "email", "phone", "subject", "type", "message"];

const labelOf = (key) => {
  const words = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

function mergeExtraFields(form) {
  const extra = Object.entries(form)
    .filter(([key, value]) => !API_FIELDS.includes(key) && String(value ?? "").trim())
    .map(([key, value]) => `${labelOf(key)}: ${String(value).trim()}`);
  return [(form.message ?? "").trim(), extra.join("\n")].filter(Boolean).join("\n\n");
}

/** Returns an error message, or "" when the enquiry was saved. */
export async function submitEnquiry(form) {
  const phone = phoneDigits(form.phone);
  if (!form.name.trim() || !form.message.trim()) return "Please enter your name and message.";
  if (!/^[6-9]\d{9}$/.test(phone)) return "Please enter a valid 10-digit mobile number.";

  try {
    const res = await fetch(`${API_URL}/enquiry?department=${DEPARTMENT}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        phone,
        type: form.type,
        subject: form.subject.trim(),
        message: mergeExtraFields(form),
      }),
    });
    // The API can answer 200 with status: false
    const data = await res.json();
    if (res.ok && data.status === true) return "";
  } catch {
    // Network error or a non-JSON reply: same message as below
  }
  return "Your enquiry could not be sent. Please try again or call us.";
}
