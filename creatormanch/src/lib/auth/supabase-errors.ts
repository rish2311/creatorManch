/** Map Supabase Auth errors to safe, pilot-friendly messages. */
export function mapAuthErrorMessage(message: string): string {
  const lower = message.toLowerCase();

  if (
    lower.includes("rate limit") ||
    lower.includes("too many requests") ||
    lower.includes("over_request_rate_limit")
  ) {
    return "Too many attempts. Please wait a moment and try again.";
  }

  if (lower.includes("captcha")) {
    return "Captcha verification failed. Please try again.";
  }

  return message;
}
