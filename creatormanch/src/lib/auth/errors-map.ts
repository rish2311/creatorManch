/** Map auth provider errors to safe, pilot-friendly messages. */
export function mapAuthErrorMessage(message: string): string {
  const lower = message.toLowerCase();

  if (
    lower.includes("rate limit") ||
    lower.includes("too many requests") ||
    lower.includes("too_many_requests")
  ) {
    return "Too many attempts. Please wait a moment and try again.";
  }

  if (lower.includes("captcha")) {
    return "Captcha verification failed. Please try again.";
  }

  if (
    lower.includes("invalid email or password") ||
    lower.includes("invalid credentials") ||
    lower.includes("user not found")
  ) {
    return "Invalid email or password.";
  }

  if (lower.includes("email not verified") || lower.includes("verify your email")) {
    return "Please verify your email before signing in.";
  }

  return message;
}
