export const IOS_APP_URL = "https://apps.apple.com/us/app/slikcash-remitance-banking/id6745021699";
export const ANDROID_APP_URL = "https://play.google.com/store/apps/details?id=com.slikcash.app";
export const PERSONAL_WEB_DISABLED = "Personal accounts are available only in the Slikcash mobile app.";

export function deviceAppUrl(userAgent: string, platform = "", maxTouchPoints = 0): string | null {
  if (/android/i.test(userAgent)) return ANDROID_APP_URL;
  if (/iPad|iPhone|iPod/i.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1)) return IOS_APP_URL;
  return null;
}

export function requireBusinessWebRole(role: string | null | undefined) {
  if (role !== "merchant") throw new Error(PERSONAL_WEB_DISABLED);
}
