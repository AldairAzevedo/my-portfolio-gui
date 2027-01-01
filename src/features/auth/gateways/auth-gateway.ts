import type { Result } from "@/shared/lib/result";

import type { Credentials } from "../model/credentials";
import type { ProfileError, SignInError } from "../model/errors";
import type { Profile } from "../model/profile";

/** Contract with my-portfolio-api, in specs/001-modern-foundation/contracts. */
export interface AuthGateway {
  /** Returns the session token. */
  signIn: (credentials: Credentials) => Promise<Result<string, SignInError>>;
  signOut: (token: string) => Promise<void>;
  getProfile: (token: string) => Promise<Result<Profile, ProfileError>>;
}
