/** First letter of the first and the last name. */
export const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/);
  const selected = words.length > 1 ? [words.at(0), words.at(-1)] : words;
  return selected
    .map(word => Array.from(word ?? "").at(0) ?? "")
    .join("")
    .toLocaleUpperCase();
};
