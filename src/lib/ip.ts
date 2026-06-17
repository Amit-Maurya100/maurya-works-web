export const QUOTE_STATUS_NEW = "NEW";

export function getClientIp(
  forwardedFor: string | null,
  realIp: string | null,
): string {
  const ip =
    forwardedFor?.split(",")[0]?.trim() ||
    realIp?.trim() ||
    "unknown";

  return ip;
}
