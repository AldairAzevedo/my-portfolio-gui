/** Runs when the server starts. Without a valid configuration, no page opens. */
export const register = async () => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { checkAuthConfiguration } = await import("@/features/auth/server");
  checkAuthConfiguration();
};
