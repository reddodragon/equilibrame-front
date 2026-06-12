import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function resolveAppPath(...segments: string[]) {
  return path.join(process.cwd(), "src", "app", ...segments);
}

describe("auth route ownership", () => {
  it("keeps login/register/callback on the auth route group only", () => {
    expect(fs.existsSync(resolveAppPath("(auth)", "login", "page.tsx"))).toBe(true);
    expect(fs.existsSync(resolveAppPath("(auth)", "register", "page.tsx"))).toBe(true);
    expect(fs.existsSync(resolveAppPath("(auth)", "auth", "callback", "page.tsx"))).toBe(true);

    expect(fs.existsSync(resolveAppPath("(public)", "login", "page.tsx"))).toBe(false);
    expect(fs.existsSync(resolveAppPath("(public)", "register", "page.tsx"))).toBe(false);
  });
});
