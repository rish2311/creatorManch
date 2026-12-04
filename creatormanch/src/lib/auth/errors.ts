export class AuthError extends Error {
  constructor(
    message: string,
    readonly code:
      | "UNAUTHENTICATED"
      | "SUSPENDED"
      | "ONBOARDING_REQUIRED"
      | "CONSENTS_REQUIRED"
      | "FORBIDDEN"
      | "NOT_IMPLEMENTED"
      | "MISCONFIGURED",
  ) {
    super(message);
    this.name = "AuthError";
  }
}
