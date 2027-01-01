export type SignInError =
  | "invalidCredentials"
  | "inactiveAccount"
  | "serviceUnavailable"
  | "unexpected";

export type ProfileError = "unauthorized" | "serviceUnavailable" | "unexpected";
