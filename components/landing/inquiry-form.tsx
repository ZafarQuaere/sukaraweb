"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

const interests = [
  "Babywear",
  "Childrenswear",
  "Ladieswear",
  "Sportswear",
  "Multiple categories",
];

export function InquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const interest = String(data.get("interest") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Sukara inquiry from ${company || name}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Interest: ${interest}`,
        "",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-[0.95rem]">
          Full name
          <input
            required
            name="name"
            autoComplete="name"
            className="h-12 rounded-2xl border border-line bg-white px-4 text-ink outline-none transition-[border-color] duration-200 focus:border-red"
          />
        </label>
        <label className="grid gap-2 text-[0.95rem]">
          Company
          <input
            required
            name="company"
            autoComplete="organization"
            className="h-12 rounded-2xl border border-line bg-white px-4 text-ink outline-none transition-[border-color] duration-200 focus:border-red"
          />
        </label>
      </div>
      <label className="grid gap-2 text-[0.95rem]">
        Work email
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className="h-12 rounded-2xl border border-line bg-white px-4 text-ink outline-none transition-[border-color] duration-200 focus:border-red"
        />
      </label>
      <label className="grid gap-2 text-[0.95rem]">
        Interest
        <select
          required
          name="interest"
          defaultValue=""
          className="h-12 rounded-2xl border border-line bg-white px-4 text-ink outline-none transition-[border-color] duration-200 focus:border-red"
        >
          <option value="" disabled>
            Select a category
          </option>
          {interests.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-[0.95rem]">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="rounded-2xl border border-line bg-white px-4 py-3 text-ink outline-none transition-[border-color] duration-200 focus:border-red"
        />
      </label>
      <button
        type="submit"
        className="btn-thread mt-2 inline-flex h-12 items-center justify-center rounded-full bg-red px-6 font-medium text-white transition-colors duration-200 hover:bg-red-deep"
      >
        Start a conversation
      </button>
      {sent ? (
        <p className="form-status small-copy text-muted" role="status">
          Your email app should open with the inquiry. If it does not, write to{" "}
          <a className="text-red underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
