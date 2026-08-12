"use client";

import { useState } from "react";

import { SectionHeading } from "@/components/section-heading";

type ReservationForm = {
  name: string;
  date: string;
  time: string;
  guests: string;
  phone: string;
};

const initialState: ReservationForm = {
  name: "",
  date: "",
  time: "",
  guests: "2",
  phone: "",
};

export function ReservationsSection() {
  const [form, setForm] = useState<ReservationForm>(initialState);
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<ReservationForm>>({});

  const validate = () => {
    const nextErrors: Partial<ReservationForm> = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.date) nextErrors.date = "Select a date.";
    if (!form.time) nextErrors.time = "Select a time.";
    if (!form.guests || Number(form.guests) < 1) nextErrors.guests = "Guests must be at least 1.";
    if (!form.phone.trim()) nextErrors.phone = "Please provide a phone number.";

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);

    if (!validate()) {
      return;
    }

    setMessage("Reservation request received. Our host team will confirm shortly.");
    setForm(initialState);
  };

  return (
    <section id="reservations" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <SectionHeading
          eyebrow="Reservations"
          title="Reserve a table with a few thoughtful details."
          description="Use the form below to request your preferred dining time. Validation is built in so guests can submit quickly from any device."
        />

        <form onSubmit={handleSubmit} className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" error={errors.name}>
              <input
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="input-shell"
                placeholder="Your full name"
              />
            </Field>
            <Field label="Phone" error={errors.phone}>
              <input
                value={form.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                className="input-shell"
                placeholder="(206) 555-0188"
              />
            </Field>
            <Field label="Date" error={errors.date}>
              <input
                type="date"
                value={form.date}
                onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
                className="input-shell"
              />
            </Field>
            <Field label="Time" error={errors.time}>
              <input
                type="time"
                value={form.time}
                onChange={(event) => setForm((current) => ({ ...current, time: event.target.value }))}
                className="input-shell"
              />
            </Field>
            <Field label="Guests" error={errors.guests}>
              <input
                type="number"
                min="1"
                max="12"
                value={form.guests}
                onChange={(event) => setForm((current) => ({ ...current, guests: event.target.value }))}
                className="input-shell"
              />
            </Field>
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-[linear-gradient(135deg,#d6b06b,#9a6e2f)] px-6 py-3 text-sm font-semibold text-black transition-transform duration-300 hover:-translate-y-0.5"
          >
            Request Reservation
          </button>

          {message ? <p className="mt-4 text-sm text-gold">{message}</p> : null}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-2 text-sm text-white/82">
      <span className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-white/52">
        {label}
        {error ? <span className="normal-case tracking-normal text-red-300">{error}</span> : null}
      </span>
      {children}
    </label>
  );
}
