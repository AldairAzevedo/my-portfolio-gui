/** First letter of the first and the last name. */
export const getInitials = (name: string) => {
  const letters = name.match(/(?<!\S)\S/gu) ?? [];
  return letters
    .filter((_, index) => index === 0 || index === letters.length - 1)
    .join("")
    .toLocaleUpperCase();
};
