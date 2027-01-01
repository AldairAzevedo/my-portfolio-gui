"use client";

interface GlobalErrorProps {
  reset: () => void;
}

/** Last resort, when the layout fails: no theme and no translations here. */
export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en-US">
      <body>
        <title>Something went wrong</title>
        <h1>The page could not be loaded</h1>
        <button type="button" onClick={reset}>
          Try again
        </button>
      </body>
    </html>
  );
}
