import { describe, expect, it } from "vitest";
import { ANDROID_APP_URL, IOS_APP_URL, deviceAppUrl, requireBusinessWebRole } from "@/lib/app-download";

describe("personal mobile-only access", () => {
  it("routes iPhone users to the approved iOS listing", () => expect(deviceAppUrl("Mozilla iPhone" )).toBe(IOS_APP_URL));
  it("routes Android users to the approved Play listing", () => expect(deviceAppUrl("Mozilla Android")).toBe(ANDROID_APP_URL));
  it("recognizes iPadOS desktop-mode browsers", () => expect(deviceAppUrl("Mozilla Macintosh", "MacIntel", 5)).toBe(IOS_APP_URL));
  it("offers both stores on desktop or unknown devices", () => { expect(deviceAppUrl("Windows")).toBeNull(); expect(deviceAppUrl("Macintosh", "MacIntel", 0)).toBeNull(); });
  it("blocks personal web authentication", () => expect(() => requireBusinessWebRole("personal")).toThrow());
  it("preserves business web authentication", () => expect(() => requireBusinessWebRole("merchant")).not.toThrow());
});
