"use client";

import { PageHeader, Section } from "@/components/site/Section";
import {
  Send,
  Handshake,
  Building2,
  Sprout,
  Landmark,
  TrendingUp,
  Leaf,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useState, useEffect } from "react";

const REASONS = [
  { icon: Handshake, label: "Partnership" },
  { icon: Building2, label: "Demo Request" },
  { icon: Sprout, label: "Franchise" },
  { icon: Landmark, label: "Government" },
  { icon: TrendingUp, label: "Investor Relations" },
  { icon: Leaf, label: "Corporate Sustainability" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [countdown, setCountdown] = useState(5);

  // Auto-refresh (reset form) after 5 seconds of successful submission
  useEffect(() => {
    if (!sent) return;
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setSent(false);
          setError(null);
          setErrors({});
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [sent]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setError(null);

    const formData = new FormData(e.currentTarget);
    const nameVal = ((formData.get("name") as string) || "").trim();
    const orgVal = ((formData.get("org") as string) || "").trim();
    const emailVal = ((formData.get("email") as string) || "").trim();
    const phoneVal = ((formData.get("phone") as string) || "").trim();
    const topicVal = ((formData.get("topic") as string) || "").trim();
    const messageVal = ((formData.get("message") as string) || "").trim();

    // Client-side validation for ALL fields in the contact form
    const newErrors: Record<string, string> = {};
    if (!nameVal) {
      newErrors.name = "Full name is required";
    }
    if (!orgVal) {
      newErrors.org = "Organization is required";
    }
    if (!emailVal) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        newErrors.email = "Please enter a valid email address";
      }
    }
    if (!phoneVal) {
      newErrors.phone = "Phone number is required";
    }
    if (!topicVal) {
      newErrors.topic = "Please select a topic";
    }
    if (!messageVal) {
      newErrors.message = "Message is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    const payload = {
      data: [
        {
          name: nameVal,
          org: orgVal,
          email: emailVal,
          phone: phoneVal,
          topic: topicVal,
          message: messageVal,
          date: new Date().toLocaleString(),
        },
      ],
    };

    try {
      const sheetDbUrl = process.env.NEXT_PUBLIC_SHEETDB_URL;
      if (!sheetDbUrl) {
        throw new Error("SheetDB URL is not configured.");
      }
      const response = await fetch(sheetDbUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => null);
        throw new Error(
          errJson?.error ||
            "Failed to submit form. Please check your connection and try again.",
        );
      }

      setSent(true);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again.";
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let's build a{" "}
            <span className="text-gradient-gold">circular future</span>{" "}
            together.
          </>
        }
        description="Tell us about your waste, your land, your city or your investment thesis — we'll get back within 48 hours."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-xl font-semibold">
                I'm interested in…
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {REASONS.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card p-3 text-sm"
                  >
                    <r.icon className="h-4 w-4 text-leaf" />
                    {r.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border/60 pt-8">
              <h3 className="font-display text-xl font-semibold">
                Direct Contact
              </h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-5 w-5 text-leaf shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">
                      Office Address
                    </p>
                    <p className="text-muted-foreground mt-0.5 leading-relaxed">
                      Unit No: 303 B, 3rd Floor, New Mark House, Plot No: 56,
                      Patrika Nagar, Madhapur Village, Sherlingampally Mandal,
                      Hyderabad - 500081.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Mail className="h-5 w-5 text-leaf shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Email Us</p>
                    <a
                      href="mailto:info@biorefiners.com"
                      className="text-muted-foreground hover:text-leaf transition-colors mt-0.5 block"
                    >
                      info@biorefiners.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Phone className="h-5 w-5 text-leaf shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Call Us</p>
                    <a
                      href="tel:+919676563991"
                      className="text-muted-foreground hover:text-leaf transition-colors mt-0.5 block"
                    >
                      +91 9676563991
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {sent ? (
            <div className="card-3d flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="h-12 w-12 rounded-full bg-leaf/10 text-leaf flex items-center justify-center">
                <Send className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold">Message Sent!</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Thank you for reaching out. Our team will review your message
                and get back to you within 48 hours.
              </p>
              <div className="text-xs text-muted-foreground bg-secondary/50 px-4 py-2 rounded-full mt-2">
                Form will automatically reset in{" "}
                <span className="font-semibold text-leaf animate-pulse">
                  {countdown}s
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setError(null);
                  setErrors({});
                }}
                className="mt-2 text-xs font-semibold text-leaf hover:underline"
              >
                Reset now
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="card-3d space-y-4 p-5 sm:p-8"
            >
              {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-600 text-xs font-medium">
                  {error}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  name="name"
                  required
                  disabled={isSubmitting}
                  error={errors.name}
                />
                <Field
                  label="Organization"
                  name="org"
                  required
                  disabled={isSubmitting}
                  error={errors.org}
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  required
                  disabled={isSubmitting}
                  error={errors.email}
                />
                <Field
                  label="Phone"
                  name="phone"
                  required
                  disabled={isSubmitting}
                  error={errors.phone}
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center">
                  Topic
                  <span className="text-red-500 ml-1 font-bold">*</span>
                </label>
                <select
                  name="topic"
                  disabled={isSubmitting}
                  className={`mt-1 w-full rounded-xl border bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                    errors.topic
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                      : "border-border focus:border-leaf focus:ring-leaf/30"
                  }`}
                >
                  <option value="">Choose a topic...</option>
                  {REASONS.map((r) => (
                    <option key={r.label} value={r.label}>
                      {r.label}
                    </option>
                  ))}
                </select>
                {errors.topic && (
                  <span className="mt-1 block text-[11px] text-red-500 font-medium">
                    {errors.topic}
                  </span>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center">
                  Message
                  <span className="text-red-500 ml-1 font-bold">*</span>
                </label>
                <textarea
                  name="message"
                  rows={5}
                  disabled={isSubmitting}
                  className={`mt-1 w-full rounded-xl border bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                    errors.message
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                      : "border-border focus:border-leaf focus:ring-leaf/30"
                  }`}
                  placeholder="Tell us about your project..."
                />
                {errors.message && (
                  <span className="mt-1 block text-[11px] text-red-500 font-medium">
                    {errors.message}
                  </span>
                )}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {isSubmitting ? "Sending..." : "Send message"}{" "}
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  disabled,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center"
      >
        {label}
        {required && <span className="text-red-500 ml-1 font-bold">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        disabled={disabled}
        className={`mt-1 w-full rounded-xl border bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
            : "border-border focus:border-leaf focus:ring-leaf/30"
        }`}
      />
      {error && (
        <span className="mt-1 block text-[11px] text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
}
