import "server-only";

type Details = Record<string, string | number>;

/**
 * One JSON object per line, the format that log collectors read. Never include
 * personal data, tokens, or the text of an error.
 */
export const logError = (event: string, details: Details) => {
  const entry = { ...details, level: "error", event, time: new Date() };
  process.stderr.write(`${JSON.stringify(entry)}\n`);
};
