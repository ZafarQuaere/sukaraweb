"use client";

import { useState } from "react";

export function ClientStrip({ names }: { names: readonly string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div className="client-strip py-8 lg:py-12" data-paused={paused}>
        <div className="client-track">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              className="client-group"
              aria-label={duplicate ? undefined : "Clients"}
              aria-hidden={duplicate ? "true" : undefined}
            >
              {names.map((name) => (
                <li key={name} className="client-name">
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="shell flex justify-end">
        <button
          type="button"
          className="client-toggle small-copy min-h-11 items-center gap-2.5 text-muted transition-colors hover:text-red-deep"
          onClick={() => setPaused((value) => !value)}
        >
          <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">
            {paused ? <path d="M2 0l10 6-10 6z" /> : <path d="M1 0h3.5v12H1zM7.5 0H11v12H7.5z" />}
          </svg>
          {paused ? "Play client names" : "Pause client names"}
        </button>
      </div>
    </div>
  );
}
