import { Fragment } from "react";
import type { CSSProperties } from "react";

export default function RevealText({
  children,
  className = "",
  offset = 0,
}: {
  children: string;
  className?: string;
  offset?: number;
}) {
  return (
    <span className={`reveal-text ${className}`}>
      {children.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <span className="word-mask">
            <span
              className="word-reveal"
              style={{ "--word-index": index + offset } as CSSProperties}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
