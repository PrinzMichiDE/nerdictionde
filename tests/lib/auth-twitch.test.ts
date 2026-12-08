import { describe, it, expect, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/prisma", () => ({ default: {} }));

import { initiateTwitchOAuth } from "@/lib/auth-twitch";

const redirectUriOf = (url: string) => new URL(url).searchParams.get("redirect_uri");

describe("initiateTwitchOAuth redirect_uri", () => {
  afterEach(() => {
    delete process.env.TWITCH_REDIRECT_URI;
  });

  it("nutzt die Origin des lokalen Aufrufs, auch wenn die Prod-URI gesetzt ist", () => {
    process.env.TWITCH_REDIRECT_URI = "https://www.nerdiction.de/api/auth/twitch/callback";
    const request = new NextRequest("http://localhost:3000/api/auth/twitch/login");
    expect(redirectUriOf(initiateTwitchOAuth(request))).toBe(
      "http://localhost:3000/api/auth/twitch/callback"
    );
  });

  it("nutzt die Origin des Prod-Aufrufs", () => {
    const request = new NextRequest("https://www.nerdiction.de/api/auth/twitch/login");
    expect(redirectUriOf(initiateTwitchOAuth(request))).toBe(
      "https://www.nerdiction.de/api/auth/twitch/callback"
    );
  });

  it("fällt ohne Request auf TWITCH_REDIRECT_URI zurück", () => {
    process.env.TWITCH_REDIRECT_URI = "https://www.nerdiction.de/api/auth/twitch/callback";
    expect(redirectUriOf(initiateTwitchOAuth())).toBe(
      "https://www.nerdiction.de/api/auth/twitch/callback"
    );
  });
});
