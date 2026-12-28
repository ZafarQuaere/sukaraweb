import { ThreadDraw } from "./thread-draw";

type StitchLineProps = {
  orientation?: "horizontal" | "vertical";
  needle?: boolean;
  className?: string;
};

export function StitchLine({
  orientation = "horizontal",
  needle = false,
  className = "",
}: StitchLineProps) {
  return (
    <ThreadDraw
      className={`stitch stitch-${orientation} ${needle ? "has-needle" : ""} ${className}`}
    >
      <span className="stitch-thread" />
      {needle ? (
        <span className="stitch-needle">
          <svg viewBox="0 0 46 6" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M0 3C0 1.4 1.6.5 5 .5L46 3 5 5.5C1.6 5.5 0 4.6 0 3Zm2.5 0c0 .6.9.9 2.4.9L10 3.4v-.8L4.9 2.1c-1.5 0-2.4.3-2.4.9Z"
            />
          </svg>
        </span>
      ) : null}
    </ThreadDraw>
  );
}
