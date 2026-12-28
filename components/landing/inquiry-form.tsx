"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const interests = ["Childrenswear", "Ladieswear", "Both"];

export function InquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    const subject = encodeURIComponent(
      `Sukara inquiry from ${value("company") || value("name")}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${value("name")}`,
        `Company: ${value("company")}`,
        `Email: ${value("email")}`,
        `Interest: ${value("interest")}`,
        "",
        value("message"),
      ].join("\n"),
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="small-copy text-muted">
          Full name
          <input required name="name" autoComplete="name" className="field text-[1.0625rem]" />
        </label>
        <label className="small-copy text-muted">
          Company
          <input
            required
            name="company"
            autoComplete="organization"
            className="field text-[1.0625rem]"
          />
        </label>
        <label className="small-copy text-muted">
          Work email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="field text-[1.0625rem]"
          />
        </label>
        <label className="small-copy text-muted">
          Interest
          <select required name="interest" defaultValue="" className="field text-[1.0625rem]">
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
      </div>
      <label className="small-copy text-muted">
        Message
        <textarea required name="message" rows={5} className="field text-[1.0625rem]" />
      </label>
      <button type="submit" className="button button-primary sm:justify-self-start">
        Send by email
      </button>
      <p className="small-copy text-muted" role="status">
        {sent ? (
          <>
            Your email app should open with the inquiry. If it does not, write to{" "}
            <a className="text-link text-ink" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
